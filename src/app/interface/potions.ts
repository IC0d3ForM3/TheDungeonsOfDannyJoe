export interface Potions {
    id: number;
    guid: string;
    userguid: string;
    name: string;
    description: string;
    type: string;
    range: string;
    effectTo: string;
    effectTime: number;
    effectNumber: number;
    value: number;
    image?: string | null;
    sound?: string | null;
    isactive: boolean;
    ispublic: boolean;
    createdby: string;
    createddate: string;
}
