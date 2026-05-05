using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Threading.Tasks;

namespace MyApp.Repositories.IRepositories;

public interface IRepository<T>
{
    T GetById(object id);
    IEnumerable<T> GetAll();

    IQueryable<T> Query();
    IEnumerable<T> Query(Expression<Func<T, bool>> predicate);

    void Insert(T entity);
    void InsertRange(IEnumerable<T> entities);

    void Delete(T entity);
    void DeleteRange(IEnumerable<T> entities);

    void Update(T entity);
    void UpdateRange(IEnumerable<T> entities);

    int Save();

    Task InsertAsync(T entity);

    Task<int> SaveAsync();

    Task<IEnumerable<T>> GetAllAsync();
    bool Exists(Func<T, bool> predicate);
    bool Exist(Expression<Func<T, bool>> predicate);
}