<script lang="ts" setup>
const landingStore = useLandingStore()
</script>

<template>
  <UContainer>
    <section
      id="home"
      class="flex justify-center items-center min-h-[90vh]"
    >
      <UPageHero
        title="Automate Your Growth"
        description="Stop wasting hours on manual workflows. Our platform handles the complexity so you can focus on scaling your business."
        orientation="vertical"
        :links="landingStore.heroLinks"
      />
    </section>

    <section
      id="benefits"
      class="flex justify-center items-center min-h-[90vh] py-16"
    >
      <UPageSection
        title="Engineered for Performance"
        description="Powerful tools designed to streamline your business operations and maximize efficiency."
        :features="landingStore.benefits"
      />
    </section>

    <section
      id="pricing"
      class="flex flex-col gap-12 justify-center items-center min-h-[90vh] py-16 scroll-mt-[10vh]"
    >
      <h2 class="text-center">
        Pricing Plans
      </h2>
      <UPricingPlans
        orientation="horizontal"
        :plans="landingStore.plans"
        class="w-full"
      />
    </section>

    <section
      id="get-started"
      class="flex justify-center items-center min-h-[90vh] py-16"
    >
      <UPageCTA
        title="Ready to Scale?"
        description="Join hundreds of businesses automating their success. Start your journey today."
        :links="landingStore.ctaLinks"
        class="w-full"
      />
    </section>
  </UContainer>
</template>
