import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { Profile } from './entities/profile.entity';
import { Action } from './entities/action.entity';

@Injectable()
export class ProfilesService {
    constructor(
        @InjectRepository(Profile)
        private profilesRepository: Repository<Profile>,
        @InjectRepository(Action)
        private actionsRepository: Repository<Action>,
    ) { }

    findAllActions() {
        return this.actionsRepository.find();
    }

    async create(createProfileDto: CreateProfileDto) {
        const { actions, ...profileData } = createProfileDto;
        const profile = this.profilesRepository.create({
            ...profileData,
            actions: actions ? actions.map(id => ({ id })) : [],
        });
        return this.profilesRepository.save(profile);
    }

    findAll() {
        return this.profilesRepository.find({ relations: ['actions', 'user'] });
    }

    findOne(id: string) {
        return this.profilesRepository.findOne({ where: { id }, relations: ['actions', 'user'] });
    }

    async update(id: string, updateProfileDto: UpdateProfileDto) {
        const { actions, ...profileData } = updateProfileDto;
        const profile = await this.profilesRepository.preload({
            id: id,
            ...profileData,
            actions: actions ? actions.map(id => ({ id })) : undefined, // Only update if provided
        });
        if (!profile) {
            throw new Error(`Profile #${id} not found`);
        }
        return this.profilesRepository.save(profile);
    }

    remove(id: string) {
        return this.profilesRepository.delete(id);
    }
}
