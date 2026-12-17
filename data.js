
const rawData = `
Agente de location :         Vacant 
Courriel :               
Téléphone :              819 568-0033, poste 535 
 
Adresses (numéros de rue) :  
• Arthur-Buies (24, 26, 28) 
• Des Étudiants (15, 20, 30) 
• Étienne-Brûlé (5) 
• Georges-Bilodeau (26) 
• Jumonville (73, 75) 
• Le Breton (6, 7, 8, 9, 27) 
• Lesage (75) 
• Mutchmore/Lesage (projet) 
• Mont-Bleu (155, 165, 175) 
• Du Conservatoire (55, 59, 63, 67, 71, 75, 79, 83, 87, 91, 95, 99, 103, 107) 
• Liverpool (151, 155, 159, 163, 167, 171, 175, 179, 183, 187, 191, 195, 199, 203, 207) 

Agente de location :         Madame Molka Nouri 
Courriel :              Nouri.m@ohoutaouais.ca 
Téléphone :              819 568-0033, poste 550 
 
Adresses (numéros de rue) :  
• Broad (135, 145, 155, 165) 
• Carillon (2028) 
• Deschênes (34) 
• Mance (20) 
• Mance (maisonnettes) 
• Sacré-Cœur (40, 50) 
• North (285, 287, 289, 291, 293) 
• Pearson (89) 
• Robert-Wright (20, 30, 40) 
• Vaudreuil (40) 
• Wilfrid-Lavigne (433, 435, 437, 345) 

Agente de location :         Madame Mélanie Lafontaine 
Courriel :              Lafontaine.m@ohoutaouais.ca 
Téléphone :              819 568-0033, poste 538 
 
Adresses (numéros de rue) :  
• Claire (20, 26) 
• De la Baie (70, 75, 115) 
• De l'Hôpital (375, 383) 
• Du Carrefour (807) 
• Fortin (60) 
• F.X.-Bouvier (46, 56, 66) 
• Gréber (452) 
• Guertin (25) 
• Lamarche (210) 
• La Savane (137, 225, 227, 235, 245) 
• Lausanne (160) 
• Marengère (73, 75, 77, 81, 85) 
• Mont-Royal (680, 690) 
• Nilphas-Richer (18, 24, 30, 36, 42) 
• Saint-René (898, 902, 906) 

Agente de location :         Madame Brigitte Morrissette Beauchamp 
Courriel :              MorrissetteBeauchamp.b@ohoutaouais.ca 
Téléphone :              819 568-0033, poste 514 
 
Adresses (numéros de rue) :  
• Beausoleil (96) 
• Church (195) 
• Des Fondateurs (10) 
• Des Sables (104, 114) 
• Dupuis (40, 44, 48) 
• Du Manoir (3) 
• Du Progrès (225, 455) 
• Gouin (463, 471, 479, 489) 
• Graveline (478, 488) 
• Hôtel-de-Ville (280) 
• Jeannine-Grégoire-Ross (131, 135, 147, 151, 155, 167, 171, 183, 187) 
• Kemp (27) 
• Laval (170) 
• La Vérendrye (365) 
• Jean-Louis-Champagne (100, 110, 120) 
• Maclaren (830, 832, 834, 836) 
• Maloney Est (1298, 1300, 1302, 1304) 
• Notre-Dame (1236, 1238, 1240) 
• Notre-Dame (240) 
• O'Farrell (38, 42, 51, 55, 59) 
• P.-Labine (193, 197, 201, 205) 
• Péribonka (7, 25) 
• Petite-Nation (94) 
• Place Bellevue (103) 
• Raphaël (40) 
• Rodolphe-Pelletier (180 à 210) 
• Saint-Denis (94) 
• Saint-Henri (230) 
• Saint-Pierre (23) 
• Saint-René Est (295-301) 
• Sully (37) 
• Transcanadienne (1346) 
• Victor-Lacelle (15) 
• Williams (610, 614) 

Agente de location :         Madame Amélie Madore 
Courriel :              Madore.a@ohoutaouais.ca 
Téléphone :              819 568-0033, poste 549 
 
Adresses (numéros de rue) :  
• Bégin (31, 33) 
• Champlain (344) 
• Duhamel (14, 16, 33) 
• Eddy (95) 
• Edgar-Chénier (12, 14, 16) 
• Hanson (81-83) 
• Hanson (maisonnettes) 
• Hanson (54) 
• Hélène-Duval (35, 49) 
• Jean-Dallaire (projet) 
• Kent (123) 
• Lambert (maisonnettes) 
• Leduc (152) 
• Lévesque (2, 4) 
• Morin (16) 
• Prévost (27, 29) 
• Sainte-Bernadette (10) 
• Viger (18) 
• Wright (35) 
`;

const locataires = [];

const blocs = rawData.split("Agente de location :").slice(1);

blocs.forEach(bloc => {
  const lignes = bloc
    .split("\n")
    .map(l => l.trim())
    .filter(l => l);

  let agent = "";
  let email = "";
  let tel = "";

  lignes.forEach((ligne) => {

    if (!agent &&
        !ligne.toLowerCase().includes("courriel") &&
        !ligne.toLowerCase().includes("téléphone") &&
        !ligne.toLowerCase().includes("adresses") &&
        !ligne.startsWith("•")
    ) {
      agent = ligne.replace("Madame", "").trim();
    }

    if (ligne.toLowerCase().includes("courriel")) {
      email = ligne.split(":")[1]?.trim() || "";
    }

    if (ligne.toLowerCase().includes("téléphone")) {
      tel = ligne.split(":")[1]?.trim() || "";
    }

    if (ligne.startsWith("•")) {
      const rue = ligne.replace("•", "").trim();

      locataires.push({
        rue,
        agent,
        tel,
        email
      });
    }
  });
});

function getCode(agent) {
  switch (agent) {
    case "Molka Nouri":
      return "molnou4";

    case "Vacant":
      return "";

    case "Mélanie Lafontaine":
      return "mellaf";

    case "Brigitte Morrissette Beauchamp":
      return "brigmor29";

    case "Amélie Madore":
      return "amemad";

    default:
      return "";
  }
}
const showCode = new URLSearchParams(window.location.search).get("code") === "1";
