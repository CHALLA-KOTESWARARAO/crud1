from django.shortcuts import render, redirect

# Temporary in-memory product list
products = [
    {'id': 1, 'name': 'Product 1', 'cost': 230},
    {'id': 2, 'name': 'Product 2', 'cost': 150},
    {'id': 3, 'name': 'Product 3', 'cost': 300},
    {'id': 4, 'name': 'Product 4', 'cost': 120},
    {'id': 5, 'name': 'Product 5', 'cost': 450},
]

def product_view(request):
    if request.method == "POST":
        name = request.POST.get("name")
        cost = request.POST.get("cost")
        if name and cost:
            new_id = len(products) + 1
            products.append({'id': new_id, 'name': name, 'cost': int(cost)})

    return render(request, "show.html", {'products': products})
