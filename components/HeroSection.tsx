import { Popcorn } from 'lucide-react'
import React from 'react'

const HeroSection = () => {
    return (
        <header className='relative h-[70vh]'>
            <div className='w-5/12 z-10 absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2'>
                <div className='flex items-center justify-center flex-col mb-4 gap-4'>
                    <div className='flex items-center justify-center w-14 h-14 rounded-xl bg-red-500 shadow-lg mb-4'>


                        <Popcorn className='w-7 h-7' />
                    </div>

                </div>
            </div>

        </header>
    )
}

export default HeroSection