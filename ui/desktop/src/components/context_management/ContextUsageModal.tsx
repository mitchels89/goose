import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';

interface ContextUsageModalProps {
  isOpen: boolean;
  onClose: () => void;
  beforeTokens: number;
  afterTokens: number;
}

export function ContextUsageModal({
  isOpen,
  onClose,
  beforeTokens,
  afterTokens,
}: ContextUsageModalProps) {
  const reduction = beforeTokens - afterTokens;
  const reductionPercent = beforeTokens > 0 ? ((reduction / beforeTokens) * 100).toFixed(1) : '0';

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Context Usage Updated</DialogTitle>
          <DialogDescription>
            Your conversation context has been recalculated based on your selections.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-subtle">Before:</span>
            <span className="text-sm font-mono font-medium">{beforeTokens.toLocaleString()} tokens</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-subtle">After:</span>
            <span className="text-sm font-mono font-medium text-green-600 dark:text-green-400">
              {afterTokens.toLocaleString()} tokens
            </span>
          </div>
          {reduction > 0 && (
            <div className="pt-2 border-t border-border-subtle">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-subtle">Reduction:</span>
                <span className="text-sm font-mono font-medium text-blue-600 dark:text-blue-400">
                  -{reduction.toLocaleString()} tokens ({reductionPercent}%)
                </span>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="pt-2">
          <Button variant="default" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


