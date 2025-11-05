import { useState } from "react";
import { InventoryData } from "../constants/Alldata";

const Module = () => {
    const [activeTab, setActiveTab] = useState("new");

    return <>
        <div className="module container">
            <div className="mod"></div>
            <div className="logo"><img src="https://static.wixstatic.com/media/f2bf43_666b8fbf23024ba296f6b1f5a902de42~mv2.png" alt="logo" /></div>
            <div className="mod"></div>
        </div>
        <div className="module_main container">
            <h1>We found some vehicles you may like.</h1>
            <div class="input-box">
                <input type="text" id="zip" required />
                <label for="zip">Enter ZIP code</label>
            </div>
            <button>Submit</button>
        </div>
        <section className="tabsSection container">
            <div className="tabsHeader">
                <button
                    className={activeTab === "new" ? "active" : ""}
                    onClick={() => setActiveTab("new")}
                >New Inventory</button>
                <button
                    className={activeTab === "certified" ? "active" : ""}
                    onClick={() => setActiveTab("certified")}
                >Certified Pre-Owned</button>
            </div>

            <div className="tabsContent container">
                {activeTab === "new" && (
                    <div className="contentBox">
                        {InventoryData.map((item) => (
                            <div className="card">
                                <img src={item.img} />
                                <h3>{item.title}</h3> 
                                <p>Starting at</p>   
                                <h2>{item.price}</h2>
                                <li>Includes:</li>
                                <p>Standard Features</p>
                                <button>View Inventory</button>
                            </div>
                        ))}
                    </div>
                )}
                {activeTab === "certified" && (
                    <div className="contentBox1">
                        <p>sgshcghxcs</p>
                    </div>
                )}
            </div>
        </section>
    </>

}

export default Module;