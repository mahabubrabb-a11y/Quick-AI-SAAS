import React from 'react'
import { useUser, SignInButton, useClerk } from '@clerk/react'

const Plan = () => {
  const { isSignedIn } = useUser()
  const clerk = useClerk() 


  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '',
      subText: 'Always free',
      features: ['Title Generation', 'Article Generation'],
      buttonText: 'Active',
      isActive: true,
      bg: 'bg-white',
    },
    {
      name: 'Premium',
      price: '$16',
      period: '/month',
      subText: 'Only billed monthly',
      features: [
        'Title Generation',
        'Article Generation',
        'Generate Images',
        '+ See all features'
      ],
      buttonText: 'Subscribe',
      isActive: false,
      bg: 'bg-white',
    }
  ]


  const handleSubscribe = async () => {
    if (isSignedIn) {
      try {
     
        await clerk.redirectToBilling();
      } catch (error) {
        console.error("Billing opening error:", error);
      }
    }
  }

  return (
    <div className='max-w-6xl mx-auto px-4 font-sans'>
      
  
      <div className='grid md:grid-cols-2 gap-6 max-w-2xl mx-auto items-stretch mt-4'>
        {plans.map((plan, index) => (
          <div 
            key={index} 
            className={`border border-gray-200 rounded-2xl p-6 shadow-md relative flex flex-col justify-between ${plan.bg}`}
          >
        
            {plan.isActive && (
              <span className='absolute top-4 right-4 bg-gray-600 text-white text-xs font-semibold px-2 py-0.5 rounded shadow-sm'>
                Active
              </span>
            )}

            <div>
              <h3 className='text-lg font-bold text-gray-700 mb-1'>{plan.name}</h3>
              
              <div className='flex items-baseline my-3'>
                <span className='text-4xl font-extrabold text-gray-700'>{plan.price}</span>
                {plan.period && <span className='text-xs font-normal text-gray-400 ml-1'>{plan.period}</span>}
              </div>

              <p className='text-[11px] text-gray-400 mb-4'>{plan.subText}</p>
              
              <div className='w-full h-[1px] bg-gray-100 my-3'></div>

              <ul className='space-y-3 my-4'>
                {plan.features.map((feature, i) => (
                  <li key={i} className='flex items-center text-xs text-gray-500 gap-2'>
                    <span className='text-gray-400 font-bold'>✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* 🔐 কন্ডিশনাল বাটন লজিক */}
            {plan.isActive ? (
              <button className='w-full py-2.5 px-4 rounded-xl text-sm font-medium bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'>
                {plan.buttonText}
              </button>
            ) : isSignedIn ? (
              <button 
                onClick={handleSubscribe}
                className='w-full py-2.5 px-4 rounded-xl text-sm font-medium transition-all bg-zinc-700 hover:bg-zinc-800 text-white shadow-sm'
              >
                {plan.buttonText}
              </button>
            ) : (
              <SignInButton mode="modal">
                <button className='w-full py-2.5 px-4 rounded-xl text-sm font-medium transition-all bg-zinc-700 hover:bg-zinc-800 text-white shadow-sm'>
                  {plan.buttonText}
                </button>
              </SignInButton>
            )}

          </div>
        ))}
      </div>

    </div>
  )
}

export default Plan