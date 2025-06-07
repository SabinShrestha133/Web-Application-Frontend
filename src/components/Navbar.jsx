export default function Navbar() {
    return(
        <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">CleanGhadi</a>
  </div>
  <div className="flex-none">
    <ul className="menu menu-horizontal px-1">
      <li><a>Your Appointment</a></li>
      <li>
        <details>
          <summary>User</summary>
          <ul className="bg-base-100 rounded-t-none p-2">
            <li><a>Info</a></li>
            <li><a>Setting</a></li>
          </ul>
        </details>
      </li>
    </ul>
  </div>
</div>
    )
}