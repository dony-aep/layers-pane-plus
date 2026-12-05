import { useState } from 'react'
import { Button, Input, TextField } from 'react-aria-components'
import { CornerDownLeft } from 'lucide-react'
import { TextIcon, SolidIcon, LightIcon, CameraIcon, NullIcon, ShapeIcon, AdjustmentIcon } from '../icons/CreationIcons'
import { ToolSheet } from '../ui/ToolSheet'
import { useHost } from '../../hooks/useHost'
import styles from './tabs.module.css'

export function LayersTab() {
  const host = useHost()
  const [text, setText] = useState('')
  const addText = () => {
    host.createTextLayer(text)
    setText('')
  }
  return (
    <div className={styles.group}>
      <TextField className={styles.field} aria-label="Text for a new text layer" value={text} onChange={setText}>
        <TextIcon size={20} />
        <Input className={styles.textInput} placeholder="Type text, press Enter"
          onKeyDown={(event) => { if (event.key === 'Enter' && !event.nativeEvent.isComposing) addText() }} />
        <Button className={`${styles.enter}${text ? ` ${styles.ready}` : ''}`} aria-label="Add text layer" onPress={addText}>
          <CornerDownLeft size={18} strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </TextField>
      <ToolSheet layout="creation" tools={[
        { id: 'solid', icon: SolidIcon, label: 'Solid', onPress: host.createSolidLayer },
        { id: 'light', icon: LightIcon, label: 'Light', onPress: host.createLight },
        { id: 'camera', icon: CameraIcon, label: 'Camera', onPress: host.createCamera },
        { id: 'null', icon: NullIcon, label: 'Null', onPress: host.createNullObject },
        { id: 'shape', icon: ShapeIcon, label: 'Shape', onPress: host.createShapeLayer },
        { id: 'adjustment', icon: AdjustmentIcon, label: 'Adjustment', onPress: host.createAdjustmentLayer },
      ]} />
    </div>
  )
}
