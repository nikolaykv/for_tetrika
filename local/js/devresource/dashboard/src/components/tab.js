export const Tab = {
    name: 'Tab',
    props: {
        name: {required: true},
        hrefTab: {required: true},
        selected: {default: false}
    },
    data() {
        return {isActive: false}
    },
    computed: {
        href() {
            return '#' + this.hrefTab.toLowerCase().replace(/ /g, '-');
        }
    },
    mounted() {
        this.isActive = this.selected;
    },
    // language=Vue
    template: `<div v-show="isActive"><slot></slot></div>`
}