import moment from "../../node_modules/moment"

const dateFormat = (date: string): string => {
    return moment(date).format("MMM Do, YYYY")
}

export default dateFormat