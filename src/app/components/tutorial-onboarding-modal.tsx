import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import { Button } from '@/shared/components/ui/button'

interface TutorialOnboardingModalProps {
  onAccept: () => void
  onDecline: () => void
}

export function TutorialOnboardingModal({
  onAccept,
  onDecline,
}: TutorialOnboardingModalProps) {
  const translate = useTranslatedMessage()

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
      <div className="border-border bg-card w-full max-w-lg rounded-3xl border p-6 shadow-2xl sm:p-7">
        <div>
          <h3 className="text-foreground text-lg font-semibold sm:text-xl">
            {translate('tutorial.title')}
          </h3>
          <p className="text-muted-foreground mt-2 text-sm leading-6">
            {translate('tutorial.description')}
          </p>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onDecline}>
            {translate('tutorial.no')}
          </Button>
          <Button onClick={onAccept}>{translate('tutorial.yes')}</Button>
        </div>
      </div>
    </div>
  )
}
