import {BitrixVue} from 'ui.vue';
import {Table} from './components/table';

export class Dashboard {
    #dashboard;

    constructor(nodeId): void {
        this.rootNode = document.querySelector(nodeId);
        this.attachTemplate();
    }

    attachTemplate(): void {
        const context = this;
        const restClient = this.restClient;
        this.#dashboard = BitrixVue.createApp({
            name: 'Dashboard',
            components: {
                'Table': Table
            },
            beforeCreate(): void {
                this.$bitrix.Application.set(context);
                this.$bitrix.RestClient.set(restClient);
            },
            // language=Vue
            template: `<Table />`
        }).mount(this.rootNode);
    }
}