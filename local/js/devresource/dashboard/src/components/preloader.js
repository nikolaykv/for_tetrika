import {Loc} from 'main.core';
import './preloader.css';

export const Preloader = {
    name: 'Preloader',
    data() {
        return {}
    },
    // language=Vue
    template: `
      <div class="preloader">
        <p>{{$Bitrix.Loc.getMessage('PRELOADER_COMPONENT_LABEL')}}</p>
        <div class="blocks">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    `
}