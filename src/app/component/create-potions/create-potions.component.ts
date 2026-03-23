import { Component, OnInit } from '@angular/core';
import { PotionsService } from '../../service/potions.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Potions } from '../../interface/potions';

@Component({
  selector: 'tdodj-create-potions',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-potions.component.html',
  styleUrls: ['./create-potions.component.css']
})
export class CreatePotionsComponent implements OnInit {
  potions: any[] = [];
  selectedPotionId: string | null = null;
  userguid: string = '';
  showForm = false;
  potionForm!: FormGroup;
  selectedImageFile!: File | null;
  selectedSoundFile!: File | null;
  types = [
    { value: 'health', label: 'Health' },
    { value: 'magic', label: 'Magic' },
    { value: 'poison', label: 'Poison' },
    { value: 'other', label: 'Other' }
  ];
  effectToOptions = [
    { value: 'HP', label: 'HP' },
    { value: 'df', label: 'df' },
    { value: 'stamina', label: 'Stamina' },
    { value: 'mind', label: 'Mind' },
    { value: 'sneak', label: 'Sneak' },
    { value: 'magic', label: 'Magic' },
    { value: 'site', label: 'Site' },
    { value: 'AE', label: 'AE' }
  ];

  constructor(private fb: FormBuilder, private potionsService: PotionsService) {
    this.potionForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      type: ['', Validators.required],
      range: [0, [Validators.required, Validators.min(0), Validators.max(5)]],
      effectTo: ['', Validators.required],
      effectTime: [0, [Validators.required, Validators.min(0)]],
      effectNumber: [0, [Validators.required, Validators.min(0)]],
      value: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    // TODO: Set userguid from auth/user service
    this.userguid = this.getUserGuid();
    this.loadPotions();
  }

  getUserGuid(): string {
    // Replace with real user guid fetch
    return localStorage.getItem('userguid') || '';
  }

  loadPotions() {
    if (this.userguid) {
      this.potionsService.getByUserID(this.userguid).subscribe(potions => {
        this.potions = potions;
      });
    }
  }

  onFileChange(event: Event, type: 'image' | 'sound') {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      if (type === 'image') {
        this.selectedImageFile = input.files[0];
      } else if (type === 'sound') {
        this.selectedSoundFile = input.files[0];
      }
    }
  }
  showNewForm() {
    this.showForm = true;
    this.selectedPotionId = null;
    this.potionForm.reset();
    this.selectedImageFile = null;
    this.selectedSoundFile = null;
  }

  selectPotion(potion: any) {
    this.selectedPotionId = potion.id;
    this.showForm = true;
    this.potionForm.patchValue({
      name: potion.name,
      description: potion.description,
      type: potion.type,
      range: potion.range,
      effectTo: potion.effectTo,
      effectTime: potion.effectTime,
      effectNumber: potion.effectNumber,
      value: potion.value
    });
    this.selectedImageFile = null;
    this.selectedSoundFile = null;
  }
  cancel() {
    this.showForm = false;
    this.potionForm.reset();
    this.selectedPotionId = null;
    this.selectedImageFile = null;
    this.selectedSoundFile = null;
  }

  submit() {
    if (this.potionForm.valid) {
      const formData = new FormData();
      const potion: Potions = {
        ...this.potionForm.value,
        userguid: this.userguid,
        id: this.selectedPotionId || undefined,
        image: this.selectedImageFile || undefined,
        sound: this.selectedSoundFile || undefined
      };

      const saveOrUpdate = this.selectedPotionId
        ? this.potionsService.updatePotion(potion)
        : this.potionsService.savePotion(potion);
      saveOrUpdate.subscribe(() => {
        this.showForm = false;
        this.potionForm.reset();
        this.selectedPotionId = null;
        this.selectedImageFile = null;
        this.selectedSoundFile = null;
        this.loadPotions();
      });
    }
  }
}
