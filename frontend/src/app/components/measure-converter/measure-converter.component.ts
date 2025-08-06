import { Component } from '@angular/core';

@Component({
  selector: 'app-measure-converter',
  templateUrl: './measure-converter.component.html',
  styleUrl: './measure-converter.component.scss'
})
export class MeasureConverterComponent {

  amount: number = 0;
  fromUnit: string = 'cup';
  toUnit: string = 'ml';
  selectedIngredient: string = 'flour';
  result: number | null = null;

  volumeUnits: string[] = ['cup', 'tbsp', 'tsp', 'ml'];
  weightUnit: string = 'g';

  allUnits: string[] = [...this.volumeUnits, this.weightUnit];

  // US Measure : ml Metric
  volumeMap : { [key: string] : number} = {
    cup : 240,
    tbsp : 15,
    tsp: 5,
    ml : 1
  };

  // cup : g
  ingredientCupWeights : { [key : string] : number} = {
    flour : 120,
    sugar : 200,
    butter : 227,
    cocoa : 100,
    oats : 90,
    milk: 240,
    water: 240,
    oil: 220,
    honey: 340
  }

  ingredients: string[] = Object.keys(this.ingredientCupWeights);
  liquidIngredients: string[] = ['milk', 'water', 'oil', 'honey'];

  get isLiquidIngredient(): boolean {
    return this.liquidIngredients.includes(this.selectedIngredient);
  }

  isConversionValid(): boolean {
    const isWeight = this.fromUnit === 'g' || this.toUnit === 'g';
    const involvesMl = this.fromUnit === 'ml' || this.toUnit === 'ml';

    if (involvesMl && isWeight && !this.isLiquidIngredient) {
      return false;
    }
    return true;
  }


  get isWeightToVolume(): boolean {
    return this.fromUnit === 'g' && this.toUnit !== 'g';
  }

  get isVolumeToWeight(): boolean {
    return this.toUnit === 'g' && this.fromUnit !== 'g';
  }

  get ingredientRequired(): boolean {
    return this.isWeightToVolume || this.isVolumeToWeight;
  }

  convert() {

    if (!this.amount || this.amount <= 0) {
      this.result = null;
      return;
    }

    if (!this.isConversionValid()) {
      this.result = null;
      return;
    }

    if (this.isVolumeToWeight) {
      const ml = this.amount * this.volumeMap[this.fromUnit];
      const cups = ml / this.volumeMap['cup'];
      const gramsPerCup = this.ingredientCupWeights[this.selectedIngredient];
      this.result = parseFloat((cups * gramsPerCup).toFixed(2));
      return;
    }

    if (this.isWeightToVolume) {
      const gramsPerCup = this.ingredientCupWeights[this.selectedIngredient];
      const cups = this.amount / gramsPerCup;
      const ml = cups * this.volumeMap['cup'];
      this.result = parseFloat((ml / this.volumeMap[this.toUnit]).toFixed(2));
      return;
    }

    //console.log("ml to volume");
    const fromMl = this.amount * this.volumeMap[this.fromUnit];
    this.result = parseFloat((fromMl / this.volumeMap[this.toUnit]).toFixed(2));
  }

}
