import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm {
  formData: any = {};
  isFirstSubmit = true;

  submitForm(form: any) {

    //Convert form value to an object
    const dataObject = { ...form.value };

    console.log("Form Data (Object): ", dataObject);

    if (this.isFirstSubmit) {
      this.formData = dataObject;  
      this.isFirstSubmit = false;
    } else {
      this.formData = {}; 
      this.isFirstSubmit = true;
    }

    form.reset();
  }
}


