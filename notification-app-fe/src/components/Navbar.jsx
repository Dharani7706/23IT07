export default function Navbar() {
  return (
    <nav>
      <ul style={{ display: 'flex', justifyContent: 'space-around', listStyleType: 'none' }}>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  )
}