import {BitrixVue} from 'ui.vue';
import "./editable.css";

// Кастомная дирректива
BitrixVue.directive('click-outside', {
    bind(el, binding, vnode) {
        el.event = function (event) {
            // Проверяем, был ли сделан клик вне элемента
            if (!(el === event.target || el.contains(event.target))) {
                // Вызываем обработчик события из директивы
                vnode.context[binding.expression](event);
            }
        };
        document.body.addEventListener('click', el.event);
    },
    unbind(el) {
        document.body.removeEventListener('click', el.event);
    }
});

export const Editable = {
    name: 'Editable',
    props: {
        value: {
            type: Object,
            required: true
        },
        id: {
            type: String,
            required: true
        },
        column: {
            type: String,
            required: true
        }
    },
    data() {
        return {tempValue: null, editing: false}
    },
    computed: {
        editedValue: {
            get() {
                return this.tempValue !== null ? this.tempValue : this.value.item;
            },
            set(newValue) {
                this.tempValue = newValue;
            }
        }
    },
    methods: {
        enableEditing: function () {
            if (this.$bitrix.Data.get('isAdmin')) {
                this.tempValue = this.value.item;
                this.editing = true;
            }
        },
        disableEditing: function () {
            this.tempValue = null;
            this.editing = false;
        },
        handleInput: function (event) {
            this.editedValue = event.target.value.replace(/\D/g, '');
        },
        saveEdit: function () {
            this.$emit('editable', {editedValue: this.editedValue, id: this.$props.id, column: this.$props.column});
            this.disableEditing();
        },
        closeEditable(event) {
            if (!(this.$el === event.target || this.$el.contains(event.target))) {
                this.disableEditing();
            }
        }
    },
    // language=Vue
    template: `
      <div class="editable">
        <span v-if="!editing">
          <span v-on:click="enableEditing" class="edit-row">{{ value.item }}</span>
        </span>
        <span v-else>
          <span class="edit-row">{{ value.item }}</span>
          <div class="editable-popover" v-click-outside="closeEditable">
            <div class="arrow"></div>
            <h3>{{ value.head }}</h3>
            <div class="popover-content">
              <div class="editable-input">
                <input type="text" v-model="tempValue" v-on:input="handleInput"/>
              </div>
              <div class="editable-buttons">
                <button v-on:click="saveEdit" class="popover-btn-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                       class="bi bi-check-lg" viewBox="0 0 16 16">
                    <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/>
                  </svg>
                </button>
                <button v-on:click="disableEditing" class="popover-btn-default">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-lg"
                       viewBox="0 0 16 16">
                    <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </span>
      </div>
    `,
}