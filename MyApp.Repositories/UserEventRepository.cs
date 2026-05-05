using MyApp.DataContext;
using MyApp.EntityModels;
using MyApp.Repositories;

public class UserEventRepository(AppDataContext dbContext) : BaseRepository<UserEvent>(dbContext), IUserEventRepository
{

}