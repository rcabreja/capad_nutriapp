const { DataSource } = require('typeorm');
const bcrypt = require('bcrypt');
const path = require('path');

// Use path.join to avoid any potential path separator issues
const UserPath = path.join(__dirname, 'dist', 'users', 'entities', 'user.entity');
const ProfilePath = path.join(__dirname, 'dist', 'profiles', 'entities', 'profile.entity');
const ActionPath = path.join(__dirname, 'dist', 'profiles', 'entities', 'action.entity');

console.log('Loading User entity from:', UserPath);
const { User } = require(UserPath);
console.log('Loading Profile entity from:', ProfilePath);
const { Profile } = require(ProfilePath);
console.log('Loading Action entity from:', ActionPath);
const { Action } = require(ActionPath);

const AppDataSource = new DataSource({
    type: "postgres",
    host: "postgres",
    port: 5432,
    username: "admin",
    password: "password",
    database: "nutriapp",
    entities: [User, Profile, Action],
    synchronize: false,
});

async function resetAdmin() {
    try {
        console.log('Initializing DataSource...');
        await AppDataSource.initialize();
        const repository = AppDataSource.getRepository(User);

        // Find and delete existing
        console.log('Checking for existing admin...');
        const existing = await repository.findOne({ where: { email: 'admin@example.com' } });
        if (existing) {
            await repository.remove(existing);
            console.log('Existing admin user deleted.');
        }

        // Create Default Actions
        const actionsRepository = AppDataSource.getRepository(Action);
        const defaultActions = [
            { name: 'create_user', description: 'Agregar Usuario' },
            { name: 'update_user', description: 'Editar Usuario' },
            { name: 'disable_user', description: 'Deshabilitar Usuario' }
        ];

        console.log('Seeding actions...');
        for (const actionData of defaultActions) {
            const existingAction = await actionsRepository.findOne({ where: { name: actionData.name } });
            if (!existingAction) {
                const action = actionsRepository.create(actionData);
                await actionsRepository.save(action);
                console.log(`Action created: ${actionData.description}`);
            }
        }

        // Create new admin user
        console.log('Creating admin user...');
        const hashedPassword = await bcrypt.hash('admin', 10);
        const actionRepository = AppDataSource.getRepository(Action);
        const profileRepository = AppDataSource.getRepository(Profile);

        const allActions = await actionRepository.find();

        const profile = profileRepository.create({
            actions: allActions
        });

        const user = repository.create({
            email: 'admin@example.com',
            password: hashedPassword,
            isActive: true,
            firstName: 'Admin',
            lastName: 'User',
            profile: profile
        });

        await repository.save(user);
        console.log('New admin user created with password: admin');
        await AppDataSource.destroy();
    } catch (error) {
        console.error('Error resetting admin:', error);
        if (AppDataSource.isInitialized) await AppDataSource.destroy();
    }
}

resetAdmin();
