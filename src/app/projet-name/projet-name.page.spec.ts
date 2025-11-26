import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjetNamePage } from './projet-name.page';

describe('ProjetNamePage', () => {
  let component: ProjetNamePage;
  let fixture: ComponentFixture<ProjetNamePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjetNamePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
