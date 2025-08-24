import React from 'react'

const Navbar = () => {
  const menuItems = ["About", "Home", "Process", "Contact"];
  
  return (
    <div>
      <header className='bg-wite'>
        <nav className='max-w-[1400px] mx-auto px-10 h-[14vh] items-center flex justify-between' >
          {/* Logo */}
          <a href='#' className='text-3xl font-bold'>Gr<span className='text-orange-500 uppercase'>o</span>cify</a>

          {/* Desktop Menu */}
          
          <ul className='flex items-center gap-x-16'>
            {menuItems.map((item, index) => (
              <li key={index}>
                <a 
                  href={`#${item.toLowerCase()}`} 
                  className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* <ul className='flex items-center gap-x-16 '>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Home</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact</a></li>
            
          </ul> */}


          {/* Nav Actions */}
          <div>
            
          </div>
        </nav>
      </header>
      {/* <h1>Navbar</h1> */}
    </div>
  )
}

export default Navbar