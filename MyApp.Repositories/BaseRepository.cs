using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using MyApp.Repositories.IRepositories;

namespace MyApp.Repositories;

public class BaseRepository<T>(DbContext dbContext) : IRepository<T> where T : class
{
    private DbContext DbContext { get; set; } = dbContext;

    public void Insert(T entity)
    {
        DbContext.Set<T>().Add(entity);
    }

    public bool Exists(Func<T, bool> predicate)
    {
        return DbContext.Set<T>().Any(predicate);
    }

    public bool Exist(Expression<Func<T, bool>> predicate)
    {
        return DbContext.Set<T>().Any(predicate);
    }


    public void InsertRange(IEnumerable<T> entities)
    {
        DbContext.Set<T>().AddRange(entities);
    }

    public IQueryable<T> Query()
    {
        return DbContext.Set<T>().AsQueryable();
    }

    public IEnumerable<T> Query(Expression<Func<T, bool>> predicate)
    {
        return DbContext.Set<T>().Where(predicate);
    }

    public void Update(T entity)
    {
        DbContext.Set<T>().Update(entity);
    }

    public void UpdateRange(IEnumerable<T> entities)
    {
        DbContext.Set<T>().UpdateRange(entities);
    }

    public void Delete(T entity)
    {
        DbContext.Set<T>().Remove(entity);
    }

    public void DeleteRange(IEnumerable<T> entity)
    {
        DbContext.Set<T>().RemoveRange(entity);
    }

    public int Save()
    {
        return DbContext.SaveChanges();
    }

    // public int Save()
    // {
    //     var auditEntries = OnBeforeSaveChanges();
    //
    //     var result = DbContext.SaveChanges();
    //
    //     if (auditEntries.Any())
    //     {
    //         DbContext.Set<AuditTrail>().AddRange(auditEntries);
    //         DbContext.SaveChanges();
    //     }
    //
    //     return result;
    // }


    public IEnumerable<T> GetAll()
    {
        return DbContext.Set<T>().ToList();
    }

    public T GetById(object id)
    {
        return DbContext.Set<T>().Find(id);
    }


    public async Task InsertAsync(T entity)
    {
        await DbContext.Set<T>().AddAsync(entity);
    }

    public async Task<int> SaveAsync()
    {
        return await DbContext.SaveChangesAsync();
    }

    // public async Task<int> SaveAsync()
    // {
    //     var auditEntries = OnBeforeSaveChanges();
    //
    //     var result = await DbContext.SaveChangesAsync();
    //
    //     if (auditEntries.Any())
    //     {
    //         DbContext.Set<AuditTrail>().AddRange(auditEntries);
    //         await DbContext.SaveChangesAsync();
    //     }
    //
    //     return result;
    // }

    public async Task<IEnumerable<T>> GetAllAsync()
    {
        return await DbContext.Set<T>().ToListAsync();
    }
}