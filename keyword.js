export default function keyWordFormat(keyword) {
    if (keyword) {
        keyword = keyword.split("");
        let newKeyword = keyword.map(element => {
            if (element == " ") {
                return "_"
            }
            return element
        });
        keyword = ""
        newKeyword = newKeyword.forEach(element => {
            keyword += element;
        });
        return keyword
    }
}
