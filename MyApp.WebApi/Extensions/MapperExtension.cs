using AutoMapper;
using MyApp.WebApi.Dtos;

namespace MyApp.WebApi.Extensions;

public static class MapperExtension
{
    public static TDestination MapTo<TSource, TDestination>(this TDestination destination, TSource source,
        IMapper mapper)
    {
        return mapper.Map(source, destination);
    }

    public static TDestination MapFrom<TDestination>(this BaseDto dto, IMapper mapper)
    {
        return mapper.Map<TDestination>(dto);
    }


    public static DateTime ToDateTime(this long milliseconds)
    {
        var date =  DateTime.UnixEpoch.AddMilliseconds(milliseconds);
        return date;
    }
}