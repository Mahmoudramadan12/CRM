var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

var leads = new List<Lead>();

app.MapPost("/leads", (Lead lead) =>
{
	lead.Id = leads.Count + 1;
	lead.Status = "new";
	lead.CreatedAt = DateTime.Now;
	leads.Add(lead);
	return Results.Ok(lead);
});

app.MapGet("/leads", () => leads);

app.Run();

record Lead
{
	public int Id { get; set; }
	public string? Name { get; set; }
	public string? Phone { get; set; }
	public string? Budget { get; set; }
	public string? Area { get; set; }
	public string? UnitType { get; set; }
	public string? Status { get; set; }
	public DateTime CreatedAt { get; set; }
}