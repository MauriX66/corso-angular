import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'App Angular';

  x = 20;

  students = signal([
    { id: 1, fn: 'Mario', ln: 'Rossi' },
    { id: 2, fn: 'Luigi', ln: 'Verdi' },
    { id: 3, fn: 'Laura', ln: 'Neri' },
    { id: 4, fn: 'Anna', ln: 'Bianchi' }
  ])

  counter = signal(0);
  text = signal('');

  increment() {
    this.counter.update(c => c + 1);
  }

  decrement() {
    this.counter.update(c => c - 1);
  }

  setCounter(value: number) {
    this.counter.set(value);
  }

  addStudent() {
    const id = this.students().length + 1;
    const newStudent = { id, fn: 'Nuovo' + id, ln: 'Studente' + id};
    this.students.update(stud => [
      ...stud, 
      newStudent
    ]);
  }

  updatetudentInfo(id: number) {
    this.students.update(stud => stud.map(s => 
      s.id === id ? {...s, ln: 'Green'} : s))     
    }

  orderStudentsRandom() {
    this.students.update(stud => 
      stud.sort(() => Math.random() - 0.5)
    );
  }
}
