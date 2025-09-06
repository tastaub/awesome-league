import { DocumentArrowDownIcon, DocumentArrowUpIcon } from '@heroicons/react/20/solid'

interface HeaderProps {
  onExport: () => void
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void
  onReset: () => void
  fileInputRef: React.RefObject<HTMLInputElement | null>
}

export function Header({ onExport, onImport, onReset, fileInputRef }: HeaderProps) {

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
      <div className="text-center sm:text-left mb-4 sm:mb-0">
        <h1 className="text-3xl font-bold text-gray-900">A Most Excellent League</h1>
        <p className="text-lg text-gray-600 mt-1">Trade Budget Ledger</p>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={onExport}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
        >
          <DocumentArrowDownIcon className="size-4" />
          Export
        </button>
        
        <label className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer text-sm">
          <DocumentArrowUpIcon className="size-4" />
          Import
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={onImport}
            className="hidden"
          />
        </label>
        
        <button
          onClick={onReset}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
        >
          Reset
        </button>
      </div>
    </div>
  )
}