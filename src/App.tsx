import { useState, useCallback } from 'react'
import type { AppStep, UserProfile, SimulationResult } from './types'
import StepTransition from './components/StepTransition'
import Navbar from './components/Navbar'
import Welcome from './steps/Welcome'
import Profile from './steps/Profile'
import Simulation from './steps/Simulation'
import RiskBreakdown from './steps/RiskBreakdown'
import LifestyleIntervention from './steps/LifestyleIntervention'
import Inheritance from './steps/Inheritance'
import Report from './steps/Report'

export default function App() {
  const [step, setStep] = useState<AppStep>(0)
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward')
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [result, setResult] = useState<SimulationResult | null>(null)

  const goTo = useCallback((target: AppStep) => {
    setDirection(target > step ? 'forward' : 'backward')
    setStep(target)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [step])

  const handleBegin = useCallback(() => goTo(1), [goTo])

  const handleProfileSubmit = useCallback((p: UserProfile) => {
    setProfile(p)
    goTo(2)
  }, [goTo])

  const handleSimulationComplete = useCallback((r: SimulationResult) => {
    setResult(r)
  }, [])

  const handleReSimulate = useCallback((newProfile: UserProfile) => {
    setProfile(newProfile)
    setResult(null)
    goTo(2)
  }, [goTo])

  const handleReset = useCallback(() => {
    setProfile(null)
    setResult(null)
    setStep(0)
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar
        currentStep={step}
        onStepClick={goTo}
        onReset={handleReset}
      />

      <StepTransition stepKey={step} direction={direction}>
        {step === 0 && <Welcome onBegin={handleBegin} />}

        {step === 1 && <Profile onSubmit={handleProfileSubmit} />}

        {step === 2 && profile && (
          <Simulation
            profile={profile}
            onComplete={handleSimulationComplete}
            onViewRisks={() => goTo(3)}
            onIntervene={() => goTo(4)}
          />
        )}

        {step === 3 && result && profile && (
          <RiskBreakdown
            result={result}
            profile={profile}
            onNext={() => goTo(4)}
          />
        )}

        {step === 4 && result && profile && (
          <LifestyleIntervention
            profile={profile}
            result={result}
            onReSimulate={handleReSimulate}
            onNext={() => goTo(5)}
          />
        )}

        {step === 5 && result && (
          <Inheritance
            result={result}
            onNext={() => goTo(6)}
          />
        )}

        {step === 6 && result && profile && (
          <Report
            result={result}
            profile={profile}
            onReset={handleReset}
          />
        )}
      </StepTransition>
    </div>
  )
}
