
function Header({ onToggleSidebar, isSidebarOpen }) {
    return (
        <header className="header">

            <div className="header-content">
                <h1>DSA Visualizer</h1>
                <p>Learn • Visualize • Understand.</p>
            </div>

            <button
                className="menu-toggle"
                onClick={onToggleSidebar}
                aria-label="Toggle sidebar"
                aria-expanded={isSidebarOpen}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

        </header>
    );
}

export default Header;
