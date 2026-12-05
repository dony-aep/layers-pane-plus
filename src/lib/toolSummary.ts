type SummarySetting =
  | { tool: 'duplicate'; copies: number }
  | { tool: 'split'; deleteSplitPart: boolean; trimDirection: string }
  | { tool: 'sequence'; reverseSequence: boolean }
  | { tool: 'marker'; target: 'comp' | 'layer'; numbered: boolean }
  | { tool: 'delete'; showDeleteConfirmation: boolean }

export function toolSummary(setting: SummarySetting): string {
  switch (setting.tool) {
    case 'duplicate': return setting.copies === 1 ? '1 copy' : `${setting.copies} copies`
    case 'split': return !setting.deleteSplitPart ? 'Keeps both' : setting.trimDirection === 'left' ? 'Trims left' : 'Trims right'
    case 'sequence': return setting.reverseSequence ? 'Reversed' : 'In order'
    case 'marker': return `${setting.target === 'comp' ? 'Comp' : 'Layer'}${setting.numbered ? ', numbered' : ''}`
    case 'delete': return setting.showDeleteConfirmation ? 'Asks first' : 'No prompt'
  }
}
