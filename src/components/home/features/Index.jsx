import Container from '../../commonComponent/Container'
import { icons } from '../../../helpers/iconProvider'
import { FiPackage } from 'react-icons/fi'

const Features = () => {
    const { CiTrophy, MdOutlinePayment, BsHeadphones } = icons
    const data = [
        {
            id: 1,
            icon: FiPackage,
            title: "Fasted Delivery",
            description: "Delivery in 24/H",

        },
        {
            id: 2,
            icon: CiTrophy  ,
            title: "24 Hours Return",
            description: "100% money-back guarantee",

        },
        {
            id: 3,
            icon: MdOutlinePayment,
            title: "Secure Payment",
            description: "Your money is safe",

        },
        {
            id: 4,
            icon: BsHeadphones  ,
            title: "Support 24/7",
            description: "Live contact/message",

        },
    ]
    return (
        <section data-aos="fade-up" className=''>
            <Container>
                <div className="grid grid-cols-1 gap-4 rounded border border-gray_100 px-4 py-5 sm:grid-cols-2 lg:grid-cols-4 lg:py-8">
                    {data.map((item)=>(
                         <div key={item.id} className="flex items-center gap-x-4 border-gray_200 px-4 lg:border-r lg:px-5">
                        <span>
                            <item.icon className='text-gray_600' size={32} />
                        </span>
                        <div className="">
                            <h1  className='body_sm_400 uppercase text-gray_900'>{item.title}</h1>
                            <p className='text-gray_600 label3 '>{item.description}</p>
                        </div>
                    </div>
                    ))}
                   
                </div>
            </Container>
        </section>
    )
}

export default Features