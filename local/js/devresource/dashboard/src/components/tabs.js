import './tabs.css';

export const Tabs = {
    name: 'Tabs',
    data() {
        return {tabs: []}
    },
    created() {
        this.tabs = this.$children;
    },
    methods: {
        selectTab: function (selectedTab) {
            this.tabs.forEach(tab => {
                tab.isActive = (tab.name == selectedTab.name);
            });
        }
    },
    // language=Vue
    template: `
      <div>
        <div class="tabs">
          <ul class="tabs-links-container">
            <li v-for="tab in tabs" v-bind:class="{ 'is-active': tab.isActive }">
              <a v-bind:href="tab.href" v-on:click="selectTab(tab)">{{ tab.name }}</a>
            </li>
          </ul>
        </div>
        <div class="tabs-details">
          <slot></slot>
        </div>
      </div>
    `
}