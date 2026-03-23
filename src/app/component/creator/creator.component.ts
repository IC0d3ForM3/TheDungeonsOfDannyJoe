

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CreateDungeonComponent } from '../create-dungeon/create-dungeon.component';
import { CreateMonsterComponent } from '../create-monster/create-monster.component';
import { CreateItemComponent } from '../create-item/create-item.component';
import { CreateSpellComponent } from '../create-spell/create-spell.component';
import { CreateCurseComponent } from '../create-curse/create-curse.component';


import { CreatePotionsComponent } from '../create-potions/create-potions.component';
import { CreateNpcComponent } from '../create-npc/create-npc.component';
import { FileUploadComponent } from '../file-upload/file-upload.component';


@Component({
  selector: 'tdodj-creator',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CreateDungeonComponent,
    CreateMonsterComponent,
    CreateItemComponent,
    CreateSpellComponent,
    CreateCurseComponent,
    CreatePotionsComponent,
    CreateNpcComponent,
    FileUploadComponent
  ],
  templateUrl: './creator.component.html',
  styleUrls: ['./creator.component.css']
})
export class CreatorComponent {
  activeTab: string = 'dungeons';

  showCurseForm = false;
  showSpellForm = false;
  showPotionForm = false;
  curseForm: FormGroup;
  spellForm: FormGroup;
  potionForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.curseForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      effect: [''],
      duration: ['']
    });
    this.spellForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      range: [''],
      effectOn: [''],
      effectRounds: ['']
    });
    this.potionForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      type: ['', Validators.required],
      range: [0, [Validators.required, Validators.min(0), Validators.max(5)]],
      effectTo: ['', Validators.required],
      value: [0, [Validators.required, Validators.min(0)]]
    });
  }

  onNewDungeon() {}
  onNewMonster() {}
  onNewItem() {}

  onNewSpell() {
    this.showSpellForm = true;
  }
  onNewCurse() {
    this.showCurseForm = true;
  }
  onNewPotion() {
    this.showPotionForm = true;
  }
  submitPotion() {
    if (this.potionForm.valid) {
      // TODO: send potionForm.value to backend
      this.showPotionForm = false;
      this.potionForm.reset();
    }
  }
  cancelPotion() {
    this.showPotionForm = false;
    this.potionForm.reset();
  }
  onNewNpc() {}

  submitCurse() {
    if (this.curseForm.valid) {
      // TODO: send curseForm.value to backend
      this.showCurseForm = false;
      this.curseForm.reset();
    }
  }
  cancelCurse() {
    this.showCurseForm = false;
    this.curseForm.reset();
  }
  submitSpell() {
    if (this.spellForm.valid) {
      // TODO: send spellForm.value to backend
      this.showSpellForm = false;
      this.spellForm.reset();
    }
  }
  cancelSpell() {
    this.showSpellForm = false;
    this.spellForm.reset();
  }
}
