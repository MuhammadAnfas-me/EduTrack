export interface CreateInstructorInput{
    name : string;
    email : string
}

export interface UpdateInstructorInput{
    name?: string;
    email? : string;
}

export interface InstructorEntity{
    id : number;
    name : string;
    email : string;
    createdAt : Date;
    updatedAt : Date;
}

export interface InstructorRepository {
    create(data : CreateInstructorInput): Promise<InstructorEntity>;

    findAll(): Promise<InstructorEntity[]>;

    findById(id : number): Promise<InstructorEntity | null>;

    update(id : number, data : UpdateInstructorInput): Promise<InstructorEntity | null>;

    delete(id : number):Promise<InstructorEntity | null>
}