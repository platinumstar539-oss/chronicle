import { resources,type Attributes } from "./rules";
import { TECHNIQUES,resolveAvatarAttack,type AvatarTechnique } from "./content";
export type AvatarCombatant={id:string;name:string;attributes:Attributes;skills:Record<string,number>;energy:number;maxEnergy:number;hp:number;maxHp:number;conditions:string[]};
export const AVATAR_CONDITIONS={
 desequilibrado:"Desequilibrado: -2 na próxima ação física; termina após recuperar a postura.",
 preso:"Preso: deslocamento bloqueado; pode gastar ação e vencer teste oposto para escapar.",
 queimando:"Queimando: sofre consequência leve no fim do turno até apagar as chamas.",
 molhado:"Molhado: pode facilitar técnicas de água e aumentar risco de condução elétrica.",
 exausto:"Exausto: -2 em testes físicos e não pode usar técnica de custo 4+.",
 concentrando:"Concentrando: prepara técnica; se sofrer dano, teste de Disciplina para manter."
} as const;
export function createAvatarCombatant(id:string,name:string,attributes:Attributes,skills:Record<string,number>):AvatarCombatant{
 const r=resources(attributes);return {id,name,attributes,skills,energy:r.energia,maxEnergy:r.energia,hp:r.pv,maxHp:r.pv,conditions:[]};
}
export function canUseAvatarTechnique(c:AvatarCombatant,t:AvatarTechnique,unlocked:string[]=[]){
 if(c.energy<t.cost)return {ok:false,reason:"Energia insuficiente."};
 if(t.level>=4&&!unlocked.includes(t.id))return {ok:false,reason:"Técnica avançada ainda não desbloqueada."};
 if(c.conditions.includes("exausto")&&t.cost>=4)return {ok:false,reason:"Exaustão impede técnicas de custo 4 ou mais."};
 return {ok:true,reason:""};
}
export function useAvatarTechnique(c:AvatarCombatant,t:AvatarTechnique,roll:number,defense:number,unlocked:string[]=[]){
 const gate=canUseAvatarTechnique(c,t,unlocked);if(!gate.ok)return {combatant:c,ok:false as const,reason:gate.reason};
 const total=roll+c.attributes.espirito+(c.skills.controle??0);
 const result=resolveAvatarAttack(total,defense,t);
 return {combatant:{...c,energy:c.energy-t.cost},ok:true as const,total,...result};
}
export function recoverAvatarEnergy(c:AvatarCombatant,amount:number){return {...c,energy:Math.min(c.maxEnergy,c.energy+Math.max(0,amount))};}
export function environmentalModifier(path:"water"|"earth"|"fire"|"air",scene:string){
 const s=scene.toLowerCase();const positive:Record<string,string[]>={water:["rio","mar","chuva","lago"],earth:["rocha","terra","areia","montanha"],fire:["forja","chama","calor","sol"],air:["vento","altura","corrente","espaço aberto"]};
 return positive[path].some(k=>s.includes(k))?1:-1;
}
export function resolveAvatarDuel(attackRoll:number,attackBonus:number,defense:number){const total=attackRoll+attackBonus;return {total,success:total>=defense,margin:total-defense,critical:attackRoll===20,botch:attackRoll===1};}
