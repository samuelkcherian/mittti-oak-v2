(function () {
  var categoryAssets = [
    {
      category: "Art Deco",
      images: [
        ["double-height-terracotta-luxury-living-room.webp", 941, 1670],
        ["luxury-marble-kitchen-with-sculptural-island.webp", 941, 1672],
        ["warm-luxe-kitchen-interior.webp", 941, 1672]
      ]
    },
    {
      category: "Chique",
      images: [
        ["Elegant Sage Green Living Room.webp", 1536, 1024],
        ["Elegant Sage Living Room Retreat.webp", 1254, 1254],
        ["Elegant Teal Bedroom with Palm Mural.webp", 1491, 1055],
        ["Modern Minimalist Living Room Retreat.webp", 1197, 1315],
        ["Warm Minimalist Kitchen with Gold Accents.webp", 1630, 965],
        ["Warm Modern Kitchen with Marble Island.webp", 1608, 978]
      ]
    },
    {
      category: "Contemporary",
      folder: "contemporary",
      images: [
        ["arched-tv-wall-rattan-ceiling-living-room.webp", 1920, 1521],
        ["curved-boucle-sofa-wavy-rug-living-room.webp", 1920, 1028],
        ["dining-room-rattan-pendants-indoor-garden.webp", 1920, 1193],
        ["glass-enclosed-indoor-courtyard-dining-aerial.webp", 1920, 1541],
        ["indoor-courtyard-tree-arched-dining-view.webp", 1920, 1459],
        ["open-plan-living-staircase-dining-courtyard.webp", 1920, 1168],
        ["open-slatted-walnut-pantry-shelving.webp", 1920, 1708],
        ["plaster-niche-wall-wooden-dining-table.webp", 1920, 1190],
        ["warm-walnut-kitchen-arched-entry-indoor-tree.webp", 1920, 1199],
        ["warm-walnut-kitchen-slatted-pantry-doors.webp", 1920, 1018]
      ]
    },
    {
      category: "Indian Traditional",
      images: [
        ["WhatsApp Image 2026-10-15 at 21.02.05.jpeg", 1536, 1000],
        ["WhatsApp Image 2026-10-24 at 07.57.17.jpeg", 1280, 1067],
        ["WhatsApp Image 2026-11-29 at 19.58.17 (1).jpeg", 1280, 721]
      ]
    },
    {
      category: "Minimalism",
      images: [
        ["Minimalist Gallery with Loop Sculpture.webp", 941, 1670],
        ["Modern Beige Kitchen with Top Filler Panel.webp", 941, 1670],
        ["Serene Beige Bedroom Retreat.webp", 941, 1671],
        ["Sunlit Minimalist Kitchen with Brass Accents.webp", 941, 1671],
        ["Sunlit Minimalist Kitchen with Sculptural Stools.webp", 941, 1670],
        ["Warm Minimalist Kitchen with Sunlit Shadows.webp", 941, 1671],
        ["Warm Scandinavian Minimalist Bedroom.webp", 941, 1672]
      ]
    },
    {
      category: "Modern Luxury",
      images: [
        ["elegant-luxury-living-room-with-warm-accents.webp", 1920, 1443],
        ["elegant-modern-foyer-with-golden-ring-chandelier.webp", 1920, 2295],
        ["illuminated-brass-ganesha-puja-niche.webp", 1920, 5747],
        ["luxurious-forest-green-bedroom-retreat.webp", 1920, 1058],
        ["modern-luxury-living-room-with-sculptural-lighting.webp", 1920, 1137],
        ["modern-neutral-living-room-with-sculptural-elegance.webp", 1920, 1311],
        ["patterned-sectional-living-room-walnut-fluted-wall.webp", 1920, 2157],
        ["serene-arched-mural-living-room.webp", 1920, 1067],
        ["warm-contemporary-tv-wall-living-room.webp", 1920, 1771],
        ["warm-luxury-bedroom-retreat.webp", 1920, 1307],
        ["warm-luxury-dining-room-with-arched-mirror.webp", 1920, 1076],
        ["warm-luxury-media-wall-with-netflix-display.webp", 1920, 2312],
        ["warm-marble-and-bronze-living-room.webp", 1920, 1199],
        ["warm-modern-gallery-living-room.webp", 1920, 1981],
        ["warm-modern-living-room-with-bronze-decor.webp", 1920, 1081],
        ["warm-modern-luxury-bedroom-wardrobe-vanity-view.webp", 1920, 1920],
        ["warm-modern-luxury-bedroom.webp", 1920, 1684],
        ["warm-modern-luxury-tv-wall.webp", 1920, 1432],
        ["warm-modern-open-plan-living-room.webp", 1920, 1081],
        ["warm-neutral-living-room-elegance.webp", 1920, 1540],
        ["warm-walnut-and-marble-tv-wall.webp", 1920, 1077]
      ]
    },
    {
      category: "Warm Sage",
      images: [
        ["Modern Minimalist Living Room with Marble Details.webp", 1086, 1448],
        ["Olive Green Minimalist Bedroom Sanctuary.webp", 941, 1670],
        ["Olive Serenity_ Sculptural Modern Bedroom.webp", 941, 1670],
        ["Teal Elegance in a Modern Living Room.webp", 941, 1672],
        ["Warm Olive Organic Bedroom.webp", 941, 1671],
        ["Warm Sage Minimalist Bedroom Retreat.webp", 1086, 1448]
      ]
    },
    {
      category: "Zen",
      images: [
        ["Sunlit Oak Divider Lounge.webp", 1059, 1485],
        ["Warm Minimalist Living Room Retreat.webp", 1295, 1214],
        ["Warm Rattan Kitchen Dining Retreat.webp", 1686, 933]
      ]
    },
    {
      category: "Studio feature",
      images: [
        ["tv-hall-realistic.webp", 1920, 1280, "img/tv-hall-realistic.webp"]
      ]
    }
  ];

  var displayTitles = {
    "WhatsApp Image 2026-11-29 at 19.58.17 (1).jpeg": "Teak Lattice Archway Bedroom",
    "WhatsApp Image 2026-10-24 at 07.57.17.jpeg": "Carved Coffered Ceiling Suite",
    "WhatsApp Image 2026-10-15 at 21.02.05.jpeg": "Heritage Four-Poster Bedroom"
  };

  var viewport = document.getElementById("galleryViewport");
  var gallery = document.getElementById("galleryMasonry");
  var navigation = document.querySelector(".gallery-page-shell .hero-and-navigation");
  var menuToggle = document.getElementById("mobileMenuToggle");
  var navigationLinks = document.getElementById("mobileNavDrawer");
  var lightbox = document.getElementById("galleryLightbox");
  var lightboxImage = document.getElementById("galleryLightboxImage");
  var lightboxCaption = document.getElementById("galleryLightboxCaption");
  var assets = createAssets();
  var columns = [];
  var tileWidth = 0;
  var tileHeight = 0;
  var panX = 0;
  var panY = 0;
  var targetPanX = 0;
  var targetPanY = 0;
  var velocityX = 0;
  var velocityY = 0;
  var currentLightboxIndex = 0;
  var pointerId = null;
  var pointerDownX = 0;
  var pointerDownY = 0;
  var pointerLastX = 0;
  var pointerLastY = 0;
  var pointerLastTime = 0;
  var pointerVelocityX = 0;
  var pointerVelocityY = 0;
  var isDragging = false;
  var suppressClick = false;
  var animationTime = 0;
  var resizeTimer = 0;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function getDisplayTitle(filename, category) {
    if (displayTitles[filename]) return displayTitles[filename];
    if (/^(?:WhatsApp|ChatGPT) Image\b/i.test(filename)) return category + " interior";
    return filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
  }

  function createAssets() {
    var seen = Object.create(null);
    var result = [];
    categoryAssets.forEach(function (group) {
      group.images.forEach(function (image) {
        var filename = image[0];
        if (/^ChatGPT Image Dec 22, 2026, 01_04_14 PM\.webp$/i.test(filename)) return;
        if (image[1] / image[2] < 0.6) return;
        var src = image[3] || "img/projects/" + (group.folder || group.category) + "/" + filename;
        if (seen[src]) return;
        seen[src] = true;
        result.push({
          assetIndex: result.length,
          category: group.category,
          src: src,
          width: image[1],
          height: image[2],
          title: getDisplayTitle(filename, group.category)
        });
      });
    });
    return result;
  }

  function columnCountForViewport(width) {
    if (width < 768) return 2;
    if (width < 1200) return 3;
    return 4;
  }

  function createImageCard(image, keyboardFocusable) {
    var card = document.createElement("button");
    var visual = document.createElement("img");
    var description = image.category + " interior: " + image.title;
    card.className = "gallery-image-card";
    card.type = "button";
    card.dataset.category = image.category;
    card.dataset.imageIndex = String(image.assetIndex);
    card.tabIndex = keyboardFocusable ? 0 : -1;
    card.setAttribute("aria-label", "View " + description);
    visual.src = image.src;
    visual.alt = description;
    visual.width = image.width;
    visual.height = image.height;
    visual.loading = image.assetIndex < 8 ? "eager" : "lazy";
    visual.decoding = "async";
    card.appendChild(visual);
    return card;
  }

  function categoryIsClear(image, columnIndex, start, end, checkHorizontal) {
    var column = columns[columnIndex];
    var previousCard = column.lastElementChild;
    if (previousCard && previousCard.dataset.category === image.category) return false;
    if (checkHorizontal === false) return true;

    var neighborIndexes = Array.from(new Set([
      (columnIndex - 1 + columns.length) % columns.length,
      (columnIndex + 1) % columns.length
    ])).filter(function (index) {
      return index !== columnIndex;
    });
    var gap = 10;
    for (var index = 0; index < neighborIndexes.length; index += 1) {
      var neighbor = columns[neighborIndexes[index]];
      var neighborCards = neighbor.children;
      for (var cardIndex = neighborCards.length - 1; cardIndex >= 0; cardIndex -= 1) {
        var card = neighborCards[cardIndex];
        var cardTop = card.offsetTop;
        var cardBottom = cardTop + card.offsetHeight;
        if (cardBottom < start - gap) break;
        if (cardTop > end || card.dataset.category !== image.category) continue;
        if (Math.min(end, cardBottom) - Math.max(start, cardTop) > 0) return false;
      }
    }
    return true;
  }

  function categoryConflictScore(image, columnIndex, start, end, pendingCount) {
    var column = columns[columnIndex];
    var score = 0;
    var previousCard = column.lastElementChild;
    if (previousCard && previousCard.dataset.category === image.category) {
      score += 1000000;
    }
    if (pendingCount === 1 && column.firstElementChild &&
        column.firstElementChild.dataset.category === image.category) {
      score += 1000000;
    }

    var neighborIndexes = Array.from(new Set([
      (columnIndex - 1 + columns.length) % columns.length,
      (columnIndex + 1) % columns.length
    ])).filter(function (index) {
      return index !== columnIndex;
    });
    neighborIndexes.forEach(function (neighborIndex) {
      Array.prototype.forEach.call(columns[neighborIndex].children, function (card) {
        if (card.dataset.category !== image.category) return;
        var top = card.offsetTop;
        var bottom = top + card.offsetHeight;
        var overlap = Math.min(end, bottom) - Math.max(start, top);
        if (overlap > 0) score += 1000000 + overlap;
      });
    });
    return score;
  }

  function findPlacement(pending) {
    var heights = columns.map(function (column) {
      return column.getBoundingClientRect().height;
    });
    var targetHeight = heights.reduce(function (total, height) {
      return total + height;
    }, 0) / heights.length;
    var orderedColumns = columns.map(function (column, index) {
      return { column: column, index: index, height: heights[index] };
    }).sort(function (first, second) {
      return first.height - second.height;
    });

    for (var orderedIndex = 0; orderedIndex < orderedColumns.length; orderedIndex += 1) {
      var currentColumn = orderedColumns[orderedIndex];
      var bestSafePlacement = null;
      var bestSafeDistance = Infinity;
      pending.forEach(function (image, imageIndex) {
        var column = currentColumn.column;
        var columnIndex = currentColumn.index;
        var lastCard = column.lastElementChild;
        var start = lastCard
          ? lastCard.offsetTop + lastCard.offsetHeight + 10
          : column.offsetTop;
        var projectedHeight = start + column.clientWidth * image.height / image.width;
        var seamConflict = pending.length === 1 && column.firstElementChild &&
          column.firstElementChild.dataset.category === image.category;
        if (!seamConflict &&
            categoryIsClear(image, columnIndex, start, projectedHeight, true)) {
          var distance = Math.abs(projectedHeight - targetHeight);
          if (distance < bestSafeDistance) {
            bestSafePlacement = {
              index: imageIndex,
              column: column,
              projectedHeight: projectedHeight
            };
            bestSafeDistance = distance;
          }
        }
      });
      if (bestSafePlacement) return bestSafePlacement;
    }

    var fallbackPlacement = null;
    var bestFallbackScore = Infinity;
    pending.forEach(function (image, imageIndex) {
      columns.forEach(function (column, columnIndex) {
        var lastCard = column.lastElementChild;
        var start = lastCard
          ? lastCard.offsetTop + lastCard.offsetHeight + 10
          : column.offsetTop;
        var projectedHeight = start + column.clientWidth * image.height / image.width;
        var conflictScore = categoryConflictScore(
          image,
          columnIndex,
          start,
          projectedHeight,
          pending.length
        );
        var conflictCount = Math.floor(conflictScore / 1000000);
        var overlapScore = conflictScore % 1000000;
        var fallbackScore = projectedHeight + conflictCount * 500 + overlapScore * 0.05;
        if (fallbackScore < bestFallbackScore) {
          fallbackPlacement = {
            index: imageIndex,
            column: column,
            projectedHeight: projectedHeight
          };
          bestFallbackScore = fallbackScore;
        }
      });
    });
    return fallbackPlacement;
  }

  function distributeImages(images) {
    var pending = images.slice();
    while (pending.length > 0) {
      var placement = findPlacement(pending);
      if (!placement) throw new Error("Unable to place every unique gallery image.");
      var image = pending.splice(placement.index, 1)[0];
      placement.column.appendChild(createImageCard(image, true));
    }
  }

  function balanceColumns() {
    function getHeights(assignments) {
      return assignments.map(function (cards, columnIndex) {
        var height = columns[columnIndex].offsetTop;
        cards.forEach(function (card, cardIndex) {
          var image = assets[Number(card.dataset.imageIndex)];
          height += columns[columnIndex].clientWidth * image.height / image.width;
          if (cardIndex < cards.length - 1) height += 10;
        });
        return height;
      });
    }

    function getConflictCount(assignments) {
      var layouts = assignments.map(function (cards, columnIndex) {
        var top = columns[columnIndex].offsetTop;
        return cards.map(function (card) {
          var image = assets[Number(card.dataset.imageIndex)];
          var bottom = top + columns[columnIndex].clientWidth * image.height / image.width;
          var item = { category: image.category, top: top, bottom: bottom };
          top = bottom + 10;
          return item;
        });
      });
      var conflicts = 0;
      layouts.forEach(function (items) {
        if (items.length > 1 && items[0].category === items[items.length - 1].category) {
          conflicts += 1;
        }
        for (var index = 1; index < items.length; index += 1) {
          if (items[index - 1].category === items[index].category) conflicts += 1;
        }
      });

      for (var columnIndex = 0; columnIndex < layouts.length; columnIndex += 1) {
        var nextIndex = (columnIndex + 1) % layouts.length;
        var firstIndex = 0;
        var secondIndex = 0;
        while (firstIndex < layouts[columnIndex].length &&
               secondIndex < layouts[nextIndex].length) {
          var first = layouts[columnIndex][firstIndex];
          var second = layouts[nextIndex][secondIndex];
          if (first.category === second.category &&
              Math.min(first.bottom, second.bottom) -
                Math.max(first.top, second.top) > 0) {
            conflicts += 1;
          }
          if (first.bottom <= second.bottom) firstIndex += 1;
          if (second.bottom <= first.bottom) secondIndex += 1;
        }
      }
      return conflicts;
    }

    function getSpread(assignments) {
      var heights = getHeights(assignments);
      return Math.max.apply(null, heights) - Math.min.apply(null, heights);
    }

    function cloneAssignments(assignments) {
      return assignments.map(function (cards) {
        return cards.slice();
      });
    }

    function balanceHeights(assignments) {
      for (var iteration = 0; iteration < assets.length; iteration += 1) {
        var heights = getHeights(assignments);
        var tallestIndex = heights.indexOf(Math.max.apply(null, heights));
        var shortestIndex = heights.indexOf(Math.min.apply(null, heights));
        var currentSpread = heights[tallestIndex] - heights[shortestIndex];
        if (currentSpread <= 40) return assignments;

        var best = null;
        assignments[tallestIndex].forEach(function (card, sourceIndex) {
          for (var insertIndex = 0; insertIndex <= assignments[shortestIndex].length; insertIndex += 1) {
            var candidate = cloneAssignments(assignments);
            candidate[tallestIndex].splice(sourceIndex, 1);
            candidate[shortestIndex].splice(insertIndex, 0, card);
            var spread = getSpread(candidate);
            if (spread < currentSpread - 0.5 && (!best || spread < best.spread)) {
              best = { assignments: candidate, spread: spread };
            }
          }
        });
        assignments[tallestIndex].forEach(function (card, sourceIndex) {
          assignments[shortestIndex].forEach(function (otherCard, destinationIndex) {
            var candidate = cloneAssignments(assignments);
            candidate[tallestIndex][sourceIndex] = otherCard;
            candidate[shortestIndex][destinationIndex] = card;
            var spread = getSpread(candidate);
            if (spread < currentSpread - 0.5 && (!best || spread < best.spread)) {
              best = { assignments: candidate, spread: spread };
            }
          });
        });
        if (!best) return assignments;
        assignments = best.assignments;
      }
      return assignments;
    }

    function improveCategorySpacing(assignments) {
      for (var iteration = 0; iteration < 8; iteration += 1) {
        var currentConflicts = getConflictCount(assignments);
        if (currentConflicts === 0) return assignments;
        var best = null;
        function consider(candidate) {
          var spread = getSpread(candidate);
          if (spread > 40) return;
          var conflicts = getConflictCount(candidate);
          if (conflicts < currentConflicts &&
              (!best || conflicts < best.conflicts ||
               (conflicts === best.conflicts && spread < best.spread))) {
            best = {
              assignments: candidate,
              conflicts: conflicts,
              spread: spread
            };
          }
        }

        assignments.forEach(function (cards, columnIndex) {
          for (var firstIndex = 0; firstIndex < cards.length; firstIndex += 1) {
            for (var secondIndex = firstIndex + 1; secondIndex < cards.length; secondIndex += 1) {
              var swapped = cloneAssignments(assignments);
              var card = swapped[columnIndex][firstIndex];
              swapped[columnIndex][firstIndex] = swapped[columnIndex][secondIndex];
              swapped[columnIndex][secondIndex] = card;
              consider(swapped);
            }
            for (var insertIndex = 0; insertIndex < cards.length; insertIndex += 1) {
              if (firstIndex === insertIndex) continue;
              var reordered = cloneAssignments(assignments);
              var movedCard = reordered[columnIndex].splice(firstIndex, 1)[0];
              reordered[columnIndex].splice(insertIndex, 0, movedCard);
              consider(reordered);
            }
          }
        });

        for (var firstColumn = 0; firstColumn < assignments.length; firstColumn += 1) {
          for (var secondColumn = firstColumn + 1; secondColumn < assignments.length; secondColumn += 1) {
            assignments[firstColumn].forEach(function (card, firstIndex) {
              assignments[secondColumn].forEach(function (otherCard, secondIndex) {
                var swapped = cloneAssignments(assignments);
                swapped[firstColumn][firstIndex] = otherCard;
                swapped[secondColumn][secondIndex] = card;
                consider(swapped);
              });
            });
          }
        }
        if (!best) return assignments;
        assignments = best.assignments;
      }
      return assignments;
    }

    function isBetter(candidate, current) {
      var candidateSpread = getSpread(candidate);
      var currentSpread = getSpread(current);
      var candidateBalanced = candidateSpread <= 40;
      var currentBalanced = currentSpread <= 40;
      if (candidateBalanced !== currentBalanced) return candidateBalanced;
      var candidateConflicts = getConflictCount(candidate);
      var currentConflicts = getConflictCount(current);
      return candidateConflicts < currentConflicts ||
        (candidateConflicts === currentConflicts && candidateSpread < currentSpread);
    }

    var cards = columns.reduce(function (allCards, column) {
      return allCards.concat(Array.prototype.slice.call(column.children));
    }, []);
    var bestAssignments = columns.map(function (column) {
      return Array.prototype.slice.call(column.children);
    });
    for (var attempt = 0; attempt < 4; attempt += 1) {
      var orderedCards = cards.slice();
      for (var index = orderedCards.length - 1; index > 0; index -= 1) {
        var swapIndex = Math.floor(Math.random() * (index + 1));
        var temporary = orderedCards[index];
        orderedCards[index] = orderedCards[swapIndex];
        orderedCards[swapIndex] = temporary;
      }
      orderedCards.sort(function (first, second) {
        var firstImage = assets[Number(first.dataset.imageIndex)];
        var secondImage = assets[Number(second.dataset.imageIndex)];
        return secondImage.height / secondImage.width -
          firstImage.height / firstImage.width;
      });
      var assignments = columns.map(function () {
        return [];
      });
      orderedCards.forEach(function (card) {
        var heights = getHeights(assignments);
        var shortestIndex = heights.indexOf(Math.min.apply(null, heights));
        assignments[shortestIndex].push(card);
      });
      assignments = balanceHeights(assignments);
      if (getSpread(assignments) <= 40) {
        assignments = improveCategorySpacing(assignments);
      }
      if (isBetter(assignments, bestAssignments)) {
        bestAssignments = assignments;
      }
    }

    columns.forEach(function (column) {
      column.replaceChildren();
    });
    bestAssignments.forEach(function (columnCards, columnIndex) {
      columnCards.forEach(function (card) {
        columns[columnIndex].appendChild(card);
      });
    });
  }

  function createTile(width, columnCount) {
    var tile = document.createElement("div");
    tile.className = "gallery-tile";
    tile.style.width = width + "px";
    tile.style.gridTemplateColumns = "repeat(" + columnCount + ", minmax(0, 1fr))";
    columns = [];

    for (var index = 0; index < columnCount; index += 1) {
      var column = document.createElement("div");
      column.className = "gallery-column";
      tile.appendChild(column);
      columns.push(column);
    }

    return tile;
  }

  function populateTile() {
    var images = assets.slice();
    for (var index = images.length - 1; index > 0; index -= 1) {
      var swapIndex = Math.floor(Math.random() * (index + 1));
      var temporary = images[index];
      images[index] = images[swapIndex];
      images[swapIndex] = temporary;
    }
    distributeImages(images);
    balanceColumns();

    var hasSeenAsset = Object.create(null);
    columns.forEach(function (column) {
      Array.prototype.forEach.call(column.children, function (card) {
        var assetIndex = Number(card.dataset.imageIndex);
        if (!hasSeenAsset[assetIndex]) {
          card.tabIndex = 0;
          hasSeenAsset[assetIndex] = true;
        } else {
          card.tabIndex = -1;
        }
      });
    });
  }

  function placeRepeatedTiles(baseTile) {
    tileWidth = Math.max(1, viewport.clientWidth);
    tileHeight = Math.max(1, baseTile.offsetHeight);
    gallery.replaceChildren();
    gallery.style.width = tileWidth * 3 + "px";
    gallery.style.height = tileHeight * 3 + "px";

    for (var row = 0; row < 3; row += 1) {
      for (var column = 0; column < 3; column += 1) {
        var tile = row === 1 && column === 1 ? baseTile : baseTile.cloneNode(true);
        tile.style.left = column * tileWidth + "px";
        tile.style.top = row * tileHeight + "px";
        tile.style.height = tileHeight + "px";
        tile.setAttribute("aria-hidden", String(row !== 1 || column !== 1));
        if (row !== 1 || column !== 1) {
          Array.prototype.forEach.call(tile.querySelectorAll("button"), function (card) {
            card.tabIndex = -1;
          });
        }
        gallery.appendChild(tile);
      }
    }

    gallery.style.transform = "translate3d(" + -tileWidth + "px, " + -tileHeight + "px, 0)";
    panX = 0;
    panY = 0;
    targetPanX = 0;
    targetPanY = 0;
    velocityX = 0;
    velocityY = 0;
  }

  function rebuildCanvas() {
    if (!viewport || !gallery) return;
    var width = Math.max(1, viewport.clientWidth);
    gallery.replaceChildren();
    gallery.style.width = width + "px";
    gallery.style.height = "auto";
    var baseTile = createTile(width, columnCountForViewport(width));
    gallery.appendChild(baseTile);
    populateTile();
    placeRepeatedTiles(baseTile);
  }

  function modulo(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
  }

  function animate(time) {
    var elapsed = animationTime ? Math.min(time - animationTime, 48) : 16.67;
    var frameScale = elapsed / 16.67;
    animationTime = time;

    if (pointerId === null) {
      targetPanX += velocityX * frameScale;
      targetPanY += velocityY * frameScale;
      var damping = Math.pow(reducedMotion ? 0 : 0.92, frameScale);
      velocityX *= damping;
      velocityY *= damping;
    }

    if (reducedMotion) {
      panX = targetPanX;
      panY = targetPanY;
    } else {
      var easing = 1 - Math.pow(0.82, frameScale);
      panX += (targetPanX - panX) * easing;
      panY += (targetPanY - panY) * easing;
    }

    if (tileWidth > 0 && tileHeight > 0) {
      var x = -tileWidth + modulo(panX, tileWidth);
      var y = -tileHeight + modulo(panY, tileHeight);
      gallery.style.transform = "translate3d(" + x + "px, " + y + "px, 0)";
    }
    window.requestAnimationFrame(animate);
  }

  function openLightbox(index) {
    currentLightboxIndex = (index + assets.length) % assets.length;
    var image = assets[currentLightboxIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.category + " interior: " + image.title;
    lightboxCaption.textContent = image.category + " / " + image.title;
    if (!lightbox.open) lightbox.showModal();
  }

  function handlePointerDown(event) {
    if (lightbox.open || event.button !== 0 || !viewport.contains(event.target)) return;
    pointerId = event.pointerId;
    pointerDownX = event.clientX;
    pointerDownY = event.clientY;
    pointerLastX = event.clientX;
    pointerLastY = event.clientY;
    pointerLastTime = performance.now();
    pointerVelocityX = 0;
    pointerVelocityY = 0;
    velocityX = 0;
    velocityY = 0;
    isDragging = false;
  }

  function handlePointerMove(event) {
    if (event.pointerId !== pointerId) return;
    var now = performance.now();
    var elapsed = Math.max(1, now - pointerLastTime);
    var deltaX = event.clientX - pointerLastX;
    var deltaY = event.clientY - pointerLastY;
    var movedX = event.clientX - pointerDownX;
    var movedY = event.clientY - pointerDownY;

    if (!isDragging && Math.hypot(movedX, movedY) >= 6) {
      isDragging = true;
      viewport.classList.add("is-panning");
      targetPanX += movedX;
      targetPanY += movedY;
    } else if (isDragging) {
      targetPanX += deltaX;
      targetPanY += deltaY;
    }

    if (isDragging) {
      pointerVelocityX = deltaX * 16.67 / elapsed;
      pointerVelocityY = deltaY * 16.67 / elapsed;
    }
    pointerLastX = event.clientX;
    pointerLastY = event.clientY;
    pointerLastTime = now;
  }

  function handlePointerUp(event) {
    if (event.pointerId !== pointerId) return;
    if (isDragging) {
      velocityX = pointerVelocityX;
      velocityY = pointerVelocityY;
      suppressClick = true;
      window.setTimeout(function () {
        suppressClick = false;
      }, 0);
    }
    pointerId = null;
    isDragging = false;
    viewport.classList.remove("is-panning");
  }

  function handleWheel(event) {
    if (lightbox.open || !viewport.contains(event.target)) return;
    event.preventDefault();
    var multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
    var deltaX = event.deltaX * multiplier;
    var deltaY = event.deltaY * multiplier;
    targetPanX -= deltaX;
    targetPanY -= deltaY;
    velocityX -= deltaX * 0.025;
    velocityY -= deltaY * 0.025;
  }

  rebuildCanvas();
  window.requestAnimationFrame(animate);

  window.addEventListener("pointerdown", handlePointerDown);
  window.addEventListener("pointermove", handlePointerMove);
  window.addEventListener("pointerup", handlePointerUp);
  window.addEventListener("pointercancel", handlePointerUp);
  window.addEventListener("wheel", handleWheel, { passive: false });

  gallery.addEventListener("click", function (event) {
    var card = event.target.closest(".gallery-image-card");
    if (!card) return;
    openLightbox(Number(card.dataset.imageIndex));
  });
  gallery.addEventListener("error", function (event) {
    var visual = event.target;
    if (!(visual instanceof HTMLImageElement) || !visual.closest(".gallery-image-card")) return;
    var card = visual.closest(".gallery-image-card");
    card.disabled = true;
    card.setAttribute("aria-label", "Image unavailable");
    visual.hidden = true;
    var errorMessage = document.createElement("span");
    errorMessage.className = "gallery-image-error";
    errorMessage.textContent = "Image unavailable";
    card.appendChild(errorMessage);
  }, true);
  document.addEventListener("click", function (event) {
    if (!suppressClick || !viewport.contains(event.target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    suppressClick = false;
  }, true);

  if (navigation && menuToggle && navigationLinks) {
    menuToggle.addEventListener("click", function () {
      var isOpen = navigation.classList.toggle("is-menu-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navigationLinks.addEventListener("click", function (event) {
      if (!event.target.closest("a")) return;
      navigation.classList.remove("is-menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  }

  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    if (window.matchMedia("(min-width: 639px)").matches && navigation && menuToggle) {
      navigation.classList.remove("is-menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
    resizeTimer = window.setTimeout(rebuildCanvas, 120);
  });
  var motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motionPreference.addEventListener) {
    motionPreference.addEventListener("change", function (event) {
      reducedMotion = event.matches;
    });
  }

  document.getElementById("galleryLightboxClose").addEventListener("click", function () {
    lightbox.close();
  });
  document.getElementById("galleryLightboxPrev").addEventListener("click", function () {
    openLightbox(currentLightboxIndex - 1);
  });
  document.getElementById("galleryLightboxNext").addEventListener("click", function () {
    openLightbox(currentLightboxIndex + 1);
  });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      openLightbox(currentLightboxIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      openLightbox(currentLightboxIndex + 1);
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox.open) {
      event.preventDefault();
      lightbox.close();
    }
  });
})();
