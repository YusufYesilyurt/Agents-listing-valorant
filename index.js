function getApi() {
  const url = "https://valorant-api.com/v1/agents";
  fetch(url)
    .then((res) => res.json())
    .then(async (response) => await character(response));
}

function character(dt) {
  const characterArray = dt.data;
  characterArray.forEach(async (characterObject) => {
    await getCharacterData(characterObject);
  });
}

class defineCharacter {
  constructor(name, desc, img, abilities) {
    this.name = name;
    this.desc = desc;
    this.img = img;
    this.abilities = abilities;
  }

  characterAbilities() {
    let arrayAbility = [];
    this.abilities.forEach((element) => {
      arrayAbility.push(element.displayIcon);
    });
    return arrayAbility;
  }
}

function getCharacterData(characterObject) {
  const { displayName, description, bustPortrait, abilities } = characterObject;
  const characters = new defineCharacter(
    displayName,
    description,
    bustPortrait,
    abilities
  );
  createCharacter(
    characters.name,
    characters.desc,
    characters.img,
    characters.characterAbilities()
  );
}

function createCharacter(name, desc, img, arrayAbility) {
  const hero = `<img class="card-image" src="${img}" alt="" >
        <h4 class="hero-name">${name}</h4>
        <p class="card-desc"> ${desc}</p>
        <div class="ability"> 
            <img class="ability-images" src="${arrayAbility[0]}" alt=""> 
            <img class="ability-images" src="${arrayAbility[1]}" alt=""> 
            <img class="ability-images" src="${arrayAbility[2]}" alt=""> 
            <img class="ability-images" src="${arrayAbility[3]}" alt=""> 
        </div>`;

  const generalCard = document.querySelector(".general-card");
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = hero;
  generalCard.appendChild(card);
}
getApi();

const searching = document.querySelector(".search-input");

searching.addEventListener("input", (_) => {
  const value = searching.value.toUpperCase();
  const characterName = document.querySelectorAll(".hero-name");

  characterName.forEach((element) => {
    const nameText = element.innerText.toUpperCase();

    if (nameText.includes(value)) {
      element.parentElement.style.display = "block";
    } else {
      element.parentElement.style.display = "none";
    }
  });
});
