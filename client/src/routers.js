import { Main } from "./components/MainPages/Main"
import { Directories } from "./components/MainPages/Directories/Directories"
import { Sales } from "./components/MainPages/Sales"
import { SalesExpress } from "./components/MainPages/SalesExpress"
import { LoginForm } from "./components/Login/LoginForm"
import { Countries } from "./components/MainPages/Directories/Countries"
import { Cities } from "./components/MainPages/Directories/Cities"
import { Product } from "./components/MainPages/Products/Product"
import { LiveChat } from "./components/ChatPage/LiveChat"

export const routers = [

    {
        path: "/main",
        component: {
            name: Main,
        }, 
    },
    {
        path: "/directories",
        component: {
            name: Directories,
        },


    },
    {
        path: "/directories/countries",
        component: {
            name: Countries,
        },
    },
    {

        path: "/directories/cities",
        component: {
            name: Cities,
        },
    },

    {
        path: "/sales",
        component: {
            name: Sales
        },
    },
    {
        path: "/express_sales",
        component: {
            name: SalesExpress
        },
    },
    {
        path: "/products",
        component: {
            name : Product
        }
    },
    {
        path: "/",
        component: {
            name: LoginForm
        }
    },
    {
        path: "/chat",
        component: {
            name: LiveChat
        }
    }
];

