import React from 'react'

const WorkoutSession = () => {
  return (
    <section className='workout_session'>
      <div className='wrapper'>
        <h1>Workout Session</h1>
        <p>Every workout session is designed to challenge your limits, build strength, boost confidence,
           and transform your lifestyle consistently.
           </p>
           <img src="/img5.jpg" alt="Workout" />

        </div>
        <div className='wrapper'>
          <h1> FEATURED BOOTCAMPS</h1>
          <p>
            Our featured bootcamps deliver high-intensity training, expert coaching, 
            and powerful motivation to push limits and achieve rapid results.
          </p>
               <div className='bootcamps'>
                <div>
                  <h4>Elite bootcamps designed to burn and build</h4>
                  <p>Dynamic workout sessions and bootcamps crafted to boost endurance, build strength, 
                    and ignite consistent fitness progress.
                    </p>
                </div>

                <div>
                  <h4>Intense bootcamps crafted to challenge every limit</h4>
                  <p> Powerful workout sessions and bootcamps designed to burn fat, build muscle,
                       and elevate overall physical performance.
                    </p>
                </div>

                <div>
                   <h4>High-impact bootcamps focused on strength and stamina</h4>
                  <p>Structured workout sessions and bootcamps designed to improve endurance, increase power,
                     and drive steady, visible fitness results.
               </p>

                </div>

                <div>
                   <h4>Performance-driven bootcamps built for total transformation</h4>
                   <p>Goal-focused workout sessions and bootcamps that enhance strength, improve endurance,
                      and deliver long-term fitness progress.
                   </p>
                </div>
               </div>
      </div>
    </section>
  )
}

export default WorkoutSession