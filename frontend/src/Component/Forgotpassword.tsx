import Logo from '../assets/logo.png'
import { Link } from 'react-router-dom';

export default function Forgotpassword(){
return (
    <div className="flex items-center justify-center h-screen bg-white-100">
      <div className="bg-gray-200 p-5 rounded-lg shadow-md w-96">
        <img src={Logo} alt="Logo" className="w-20 mx-auto mb-1" />
        <h2 className="text-2xl font-medium mb-2 text-center">ThinnkAI</h2>
        <form>
          <div className="mb-4">
            <input
              type="Username"
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-300"
              placeholder="Username"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer bg-black text-white py-2 rounded hover:bg-black-500 transition duration-200 mb-3"
          >
           Submit
          </button>

<Link to="/" >
  <button className="w-full cursor-pointer bg-black text-white py-2 rounded hover:bg-black-500 transition duration-200">Cancel</button>
</Link>
      
 
        </form>
      </div>
    </div>
  );
}

