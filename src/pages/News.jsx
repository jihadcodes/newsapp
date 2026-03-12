
import Cart from '../components/Cart'
import Wrapper from '../components/Wrapper'


const News = ({className}) => {
  return (
    <>
      <Wrapper>
        <div className={`grid grid-cols-4 gap-6 ${className}`}>
            <Cart/>
            <Cart/>
            <Cart/>
            <Cart/>
            <Cart/>
            <Cart/>
            <Cart/>
            <Cart/>
        </div>
        </Wrapper>
      
    </>
  )
}

export default News
