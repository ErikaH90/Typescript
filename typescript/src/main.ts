const red = document.getElementById("colorred") as HTMLElement;

red.style.background = "yellow";
red.style.border = "2px solid black";
red.style.width = "200px";
red.style.height = "200px";

//Ändra saker

const sum = document.getElementById("sum") as HTMLElement;
const tal1 = document.getElementById("tal1") as HTMLInputElement;
const tal2 = document.getElementById("tal2") as HTMLInputElement;
const knapp = document.getElementById("knapp") as HTMLElement;

knapp.addEventListener("click", (event: MouseEvent) => {
  event.preventDefault();
  const firstNumber = Number(tal1.value);
  const secondNumber = Number(tal2.value);
  const total = firstNumber + secondNumber;
  sum.innerText = "Summan är " + total;
});

//En händelse

const button4 = document.getElementById("button4") as HTMLElement;
const animalList = document.getElementById("animals") as HTMLUListElement;

button4.addEventListener("click", (event: MouseEvent) => {
  event.preventDefault();

  const animals: string[] = ["katt", "hund", "sköldpadda"];

  animals.forEach((animal: string) => {
    const li = document.createElement("li");
    li.textContent = animal;
    animalList.appendChild(li);
  });
});

//Lista med händelse

class Person {
  namn: string;
  alder: number;
  yrke: string;

  constructor(namn: string, alder: number, yrke: string) {
    this.namn = namn;
    this.alder = alder;
    this.yrke = yrke;
  }

  beskriv(): string {
    return `${this.namn} är ${this.alder} år gammal.`;
  }
}

const personer: Person[] = [
  new Person("Erika", 35, "SFI-lärare"),
  new Person("Anna", 28, "Designer"),
  new Person("Johan", 42, "Ingenjör"),
  new Person("Sara", 31, "Frontend Developer"),
  new Person("Karl", 50, "Lärare")
];

const button2 = document.getElementById("show2") as HTMLElement;
const text2 = document.getElementById("text2") as HTMLElement;

button2.addEventListener("click", () => {
  text2.innerHTML = "";
  for (let i = 0; i < personer.length; i++) {
    text2.innerHTML += personer[i].beskriv() + "<br>";
  }
});

//Objekt med klass