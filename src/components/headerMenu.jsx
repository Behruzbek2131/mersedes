import { Link } from "react-router-dom"
import { MenuData, MenuData1 } from "../constants/MenuData"
import "./components.css"

const HeaderMenu = () => {
    return <>
        <section className="header-menu">
            <div className="header_menu_main">
                <div className="left_menu">
                    <Link to={"/logo"}><img src="https://www.mbusa.com/content/dam/mb-nafta/demo/Mercedes_Benz__logo--desktop.png" alt="png" /></Link>
                    {MenuData.map((item) => (
                        <Link className="menu_item"
                            to={item.path}
                            key={item.key}> <p>{item.label}</p></Link>
                    ))}
                </div>
                <div className="right_menu">
                    <div className="menus">
                        {MenuData1.map((item) => (
                            <Link className="menu_item"
                                to={item.path}
                                key={item.key}> {item.icons} <p>{item.label}</p></Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    </>

}

export default HeaderMenu