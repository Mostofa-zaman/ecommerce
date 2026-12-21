import React from 'react'
import Container from '../../commonComponent/Container'
import { imagesProvider } from '../../../helpers/imgProvider'
import { Link } from 'react-router'
const Display = () => {
  return (
    <section>
      <Container>
        <div className="grid grid-cols-1 gap-4 py-10 sm:grid-cols-2 sm:gap-5">
          <Link data-aos="fade-up" to="/shop" aria-label="Shop the featured promotion">
            <picture>
              <img src={imagesProvider.displayone} alt="Featured Clicon promotion" className="w-full rounded-lg" loading="lazy" />
            </picture>
          </Link>
          <Link data-aos="fade-up" data-aos-delay="100" to="/shop" aria-label="Explore featured products">
            <picture>
              <img src={imagesProvider.displaytwo} alt="Explore featured products" className="w-full rounded-lg" loading="lazy" />
            </picture>
          </Link>
        </div>
      </Container>
    </section>
  )
}

export default Display