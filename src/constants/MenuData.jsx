import { Icons } from "./icons"

export const MenuData = [
    {
        key: 1,
        path: "/vehicles",
        label: "Vehicles"
    },
    {
        key: 2,
        path: "/electric",
        label: "Electric"
    },
    {
        key: 3,
        path: "/shopping",
        label: "Shopping"
    },
    {
        key: 4,
        path: "/owners",
        label: "Owners"
    },
]

export const MenuData1 = [
    {
        key: 1,
        path: "/myaccount",
        label: "My Account",
        icons: <Icons.user /> 
    },
    {
        key: 2,
        path: "/finddealer",
        label: "Find a Dealer",
        icons: <Icons.location />
    },
    {
        key: 3,
        path: "/search",
        label: "Search",
        icons: <Icons.search />
    }
]