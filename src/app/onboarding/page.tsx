"use client";

import Header from "@/lib/layouts/Header";
import FormContainer from "@/lib/layouts/FormContainer";
import StepRenderer from "@/features/onboarding/components/StepRenderer";
import NavigationArrows from "@/features/onboarding/components/NavigationArrows";

export default function OnboardingPage() {
  return (
    <>
      <Header />
      <FormContainer>
        <StepRenderer />
        <NavigationArrows />
      </FormContainer>
    </>
  );
}
