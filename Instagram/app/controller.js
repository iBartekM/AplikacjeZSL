import { photos, users } from "./model.js"

const controller = {

    add: (data_tab) => {
        users.push(data_tab)
        console.log(users);
    },

    delete: () => {

    },
    update: (users) => {

        let users_filteredByData = users.filter((element) => { return element.comfirmed == false })
        let user_tab = users_filteredByData
        console.log("filtered " + user_tab[0].comfirmed);
        user_tab[0].comfirmed = true
        console.log(users);

    },
    getall: () => {
    }

}
export default controller