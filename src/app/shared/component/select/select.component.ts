import {
  Component,
  EventEmitter,
  input,
  Input,
  output,
  Output,
} from '@angular/core';

@Component({
  selector: 'app-select',
  standalone: false,
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
})
export class SelectComponent {
  // @Input() title: any = '';
  // @Input() data: any[] = [];
  title = input<any>();
  data = input<any[]>();
  @Output() selectedValue = new EventEmitter();

  detectedChanges(event: any) {
    this.selectedValue.emit(event);
  }
}
