import "./components.css"

const Header = () => {
    return (
        <>
            <header className="header">
                <div className="header_main">
                    <h1>AMG SL Roadster</h1>
                    <p>When passion never stops, desire never fades</p>
                    <button className="btn">View Inventory</button>
                </div>
            </header>
            <div className="header_bottom">
                <div className="header_bottom1 container">
                    <div className="header_text">
                        <p>Gallery</p>
                        <p>Models</p>
                    </div>
                        <button className="btn_header1">Build</button>
                </div>
            </div>
        </>
    )
}

export default Header