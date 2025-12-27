import Footer from '../Footer/Footer';
import Heading from '../Heading/Heading';
import Navbar from '/NOVERA/my-react-app/src/Component/NavBar/Navbar';
const Home = () => {
  return (
    <div className=''>
      <Navbar></Navbar>
      <Heading></Heading>

      <h1 className='flex  justify-center text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-cyan-400 to-amber-400 text-5xl md:text-6xl font-extrabold tracking-tight mt-10'>Our Items</h1>
      
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-20 ml-28 mb-8'>
        <div className="card bg-base-100 w-96 shadow-sm">
          <figure>
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Card Title</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 w-96 shadow-sm">
          <figure>
            <img className='w-96 h-56'
              src="https://i.ibb.co.com/W43DdpMX/sergey-sokolov-yx-Javcf-Ex-Ys-unsplash.jpg"
              alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Digital Camera</h2>
            <p>FullFill your photograpy dream</p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 w-96 shadow-sm">
          <figure>
            <img
              src="https://i.ibb.co.com/zhN874WW/kelly-sikkema-x-O6-NCQj-IWFY-unsplash.jpg"
              alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Stationary items</h2>
            <p>Stationary items for your office needs</p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default Home;