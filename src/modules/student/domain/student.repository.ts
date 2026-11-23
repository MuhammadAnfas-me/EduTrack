export interface CreateStudentInput{
    name : string;
    email : string;
    phone? : string; 
}

export interface UpdateStudentInput{
    name? : string;
    email? : string 
    phone? : string | null
}


export interface StudentEntity {
    id : number;
    name : string;
    email : string;
    phone : string | null;
    createdAt : Date;
    updatedAt : Date;
}

export interface StudentRepository {
    create(data : CreateStudentInput): Promise<StudentEntity>;

    findAll(): Promise<StudentEntity[]>;

    findById(id : number): Promise<StudentEntity | null>;

    update(id : number, data : UpdateStudentInput): Promise<StudentEntity | null >;

    delete(id : number): Promise<StudentEntity | null>
}