import Image from 'next/image';
import NavBar from '@/components/NavBar';

const HomePage = () =>{
  return(
  <>
    <NavBar />
    <h1>KERICHO COUNTY</h1>
    <section>

      <div>
        <h1>Featured projects</h1>
      </div>

      <div>

        <div className="border-2 w-container border-gray-500  rounded-lg max-w-md">
          <Image
            src="/images/hospital.jpeg"
            alt="Hospital construction"
            width={448}
            height={542}
          />
          <p>Hospital Construction</p> 
          <span>Budget 20 million</span>
        </div>

        <div className="border-2 w-container border-gray-500  rounded-lg max-w-md">
          <Image
            src="/images/road.jpeg"
            alt="Hospital construction"
            width={448}
            height={542}
          />
          <p>Road Rehabilitation</p>
          <span>Budget 10million per KM</span>
        </div>

        <div className="border-2 w-container border-gray-500  rounded-lg max-w-md">
          <Image
            src="/images/school.jpeg"
            alt="Hospital construction"
            width={448}
            height={542}
          />
          <p>School Construction</p>
          <span>Budget 5 million</span>
        </div>

      </div>
    </section>  

    <section>
      <div>
        <h1>Upcoming Forums</h1>
      </div>

      <div>
        <h2>Public Forum on education Initiatives</h2>
      </div>

      <div>
        <h2>Budget Allocation Meeting</h2>
      </div>
    </section>

    <section>
      <div>
        <h1>Alerts</h1>
      </div>

      <div>
        <h2>New Budget Allocated</h2>
      </div>

      <div>
        <h2>Forum Reminder: Budget Allocation Meeting</h2>
      </div>
    </section>
  </>
  )
}

export default HomePage