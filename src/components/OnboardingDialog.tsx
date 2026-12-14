import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserProfile } from "@/hooks/useUserProfile";

interface OnboardingDialogProps {
  onComplete: (profile: UserProfile) => void;
}

/** First visit only. Both steps can be skipped, nothing leaves the device */
const OnboardingDialog = ({ onComplete }: OnboardingDialogProps) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [error, setError] = useState<string | null>(null);

  const skip = () => onComplete({ name: name.trim() });

  const handleNext = () => {
    if (name.trim().length < 2) {
      setError("اكتب اسمك بحرفين على الأقل، أو تخطَّ هذه الخطوة");
      return;
    }
    setError(null);
    setStep(2);
  };

  const handleSubmit = () => {
    if (!age) {
      onComplete({ name: name.trim() });
      return;
    }
    const ageNum = Number(age);
    if (!Number.isInteger(ageNum) || ageNum < 5 || ageNum > 120) {
      setError("اكتب عمراً بين 5 و120، أو اتركه فارغاً");
      return;
    }
    onComplete({ name: name.trim(), age: ageNum });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/30 p-4 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        className="animate-enter w-full max-w-md rounded-2xl border bg-card p-6 shadow-[0_8px_24px_rgba(31,27,22,0.12)] sm:p-8"
      >
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="tabular">{step}</span> من <span className="tabular">2</span>
          </p>
          <button
            type="button"
            onClick={skip}
            className="rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-foreground"
          >
            تخطَّ
          </button>
        </div>

        {step === 1 ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleNext();
            }}
          >
            <h2 id="onboarding-title" className="text-2xl">
              ما اسمك؟
            </h2>
            <p className="mt-2 text-ink-secondary">يظهر اسمك في أعلى الصفحة فقط، ويبقى محفوظاً على جهازك.</p>
            <div className="mt-6 space-y-2">
              <Label htmlFor="onboarding-name">الاسم</Label>
              <Input
                id="onboarding-name"
                dir="auto"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 text-base"
                autoComplete="given-name"
                autoFocus
              />
              {error && <p className="text-sm text-pen">{error}</p>}
            </div>
            <Button type="submit" size="lg" className="mt-6 w-full">
              التالي
            </Button>
          </form>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <h2 id="onboarding-title" className="text-2xl">
              كم عمرك؟
            </h2>
            <p className="mt-2 text-ink-secondary">اختياري، ويمكنك تركه فارغاً.</p>
            <div className="mt-6 space-y-2">
              <Label htmlFor="onboarding-age">العمر</Label>
              <Input
                id="onboarding-age"
                type="number"
                inputMode="numeric"
                dir="ltr"
                min={5}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="h-11 text-end text-base tabular"
                autoFocus
              />
              {error && <p className="text-sm text-pen">{error}</p>}
            </div>
            <div className="mt-6 flex gap-3">
              <Button type="submit" size="lg" className="flex-[2]">
                ابدأ الدروس
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="flex-1"
                onClick={() => {
                  setError(null);
                  setStep(1);
                }}
              >
                رجوع
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default OnboardingDialog;
