import { defineStore } from 'pinia'
import type { PricingPlanProps, ButtonProps } from '@nuxt/ui'

export const useLandingStore = defineStore('landingStore', () => {
  // --- STATE ---
  const heroLinks = ref<ButtonProps[]>([
    {
      label: 'Get Started',
      variant: 'solid',
      size: 'xl',
      to: URLS.auth.registration.home
    },
    {
      label: 'Learn More',
      variant: 'soft',
      size: 'xl',
      to: URLS.benefits
    }
  ])

  const benefits = ref([
    {
      title: 'Smart Automation',
      description:
        'Eliminate repetitive tasks with our intelligent workflow engine.',
      icon: ICONS.benefits.automation
    },
    {
      title: 'Real-time Analytics',
      description:
        'Monitor your growth metrics with precision and deep insights.',
      icon: ICONS.benefits.analytics
    },
    {
      title: 'Seamless Integration',
      description: 'Connect with your existing tools in just a few clicks.',
      icon: ICONS.benefits.integration
    }
  ])

  const plans = ref<PricingPlanProps[]>([
    {
      title: 'Free',
      description: 'Signup and get free access.',
      price: '$0',
      billingCycle: '/month',
      features: ['$5 Credits', 'Lifetime access'],
      button: {
        label: 'Try Now',
        to: URLS.auth.registration.home
      }
    },
    {
      title: 'Basic',
      description: 'Coming Soon...',
      price: 'N/A',
      features: ['Coming Soon...'],
      button: {
        label: 'Coming Soon...'
      }
    },
    {
      title: 'Premium',
      description: 'Coming Soon...',
      price: 'N/A',
      features: ['Coming Soon...'],
      button: {
        label: 'Coming Soon...'
      }
    }
  ])

  const ctaLinks = ref<ButtonProps[]>([
    {
      label: 'Get Started Now',
      variant: 'solid',
      size: 'xl',
      to: URLS.auth.registration.home
    }
  ])

  // --- GETTERS ---

  // --- EXPOSE ---
  return {
    heroLinks,
    ctaLinks,
    plans,
    benefits
  }
})
