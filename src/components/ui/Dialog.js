const Dialog = ({ open, onOpenChange, children }) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="fixed inset-0 bg-black opacity-50" onClick={() => onOpenChange(false)} />
      <div className="bg-white rounded shadow-lg p-4 z-10">{children}</div>
    </div>
  )
}

export const DialogContent = ({ children }) => <div>{children}</div>
export const DialogHeader = ({ children }) => <div className="font-bold">{children}</div>
export const DialogTitle = ({ children }) => <h2 className="text-lg">{children}</h2>
export const DialogTrigger = ({ children, asChild }) => <div>{children}</div>

export default Dialog